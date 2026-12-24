import { getArticleBySlug, getArticleSlugs } from '@/lib/markdown'
import { renderSharePicture, sharePictureType } from '@/lib/share-picture'

// Drawn once, when the site is built.
export const dynamic = 'force-static'
export const dynamicParams = false

export async function generateStaticParams() {
  const slugs = await getArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article?.image) return new Response(null, { status: 404 })

  const picture = await renderSharePicture(article)
  return new Response(new Uint8Array(picture), { headers: { 'Content-Type': sharePictureType } })
}
