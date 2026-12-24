import type { MetadataRoute } from 'next'
import { getAllArticles } from '@/lib/markdown'
import { absoluteUrl, siteUrl } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles()
  // The day the site became a philosophy journal: every fixed page was rewritten.
  const relaunch = new Date('2026-12-24')
  const latest = articles[0]?.date ? new Date(articles[0].date) : relaunch
  const newest = latest > relaunch ? latest : relaunch

  return [
    {
      url: siteUrl,
      // The homepage reprints the newest piece, so it changes when that does.
      lastModified: newest,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: absoluteUrl('/archive'),
      lastModified: newest,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/about'),
      lastModified: relaunch,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...articles.map((article) => ({
      url: absoluteUrl(`/article/${article.slug}`),
      lastModified: new Date(article.updated),
      images: article.image ? [absoluteUrl(article.image)] : undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.9,
    })),
  ]
}
