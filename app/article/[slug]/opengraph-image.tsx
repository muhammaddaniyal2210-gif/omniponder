import { getArticleBySlug, getArticleSlugs } from '@/lib/markdown'
import { renderCard } from '@/lib/og'
import { siteConfig } from '@/lib/site'

export const alt = 'An OmniPonder essay. A dark apartment building at night with one window lit.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export async function generateStaticParams() {
  const slugs = await getArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  return renderCard({
    text: article?.question ?? siteConfig.name,
    detail: article ? `${article.readingTime}-minute read, by ${siteConfig.author}` : undefined,
  })
}
