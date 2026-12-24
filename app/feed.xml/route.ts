import { getAllArticles } from '@/lib/markdown'
import { sharePicture, sharePictureType } from '@/lib/share-picture'
import { absoluteUrl, siteConfig, siteUrl } from '@/lib/site'

// Nothing here reads request state, so the feed prerenders with the site.
export const dynamic = 'force-static'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const articles = await getAllArticles()
  const updated = articles[0]?.date ? new Date(articles[0].date) : new Date(0)

  const items = articles
    .map((article) => {
      const url = absoluteUrl(`/article/${article.slug}`)
      const picture = sharePicture(article)
      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(article.excerpt)}</description>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
      <dc:creator>${escapeXml(siteConfig.author)}</dc:creator>
      <category>${escapeXml(article.topic)}</category>${
        article.image
          ? `
      <media:content url="${picture.url}" medium="image" type="${sharePictureType}" width="${picture.width}" height="${picture.height}">
        <media:description type="plain">${escapeXml(picture.alt)}</media:description>
      </media:content>`
          : ''
      }
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en</language>
    <image>
      <url>${absoluteUrl('/icon-192.png')}</url>
      <title>${escapeXml(siteConfig.name)}</title>
      <link>${siteUrl}</link>
    </image>
    <lastBuildDate>${updated.toUTCString()}</lastBuildDate>
    <atom:link href="${absoluteUrl('/feed.xml')}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
