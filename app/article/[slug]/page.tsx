import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import FallingLeaves from '@/components/FallingLeaves'
import LightsComeOn from '@/components/LightsComeOn'
import ReadingCandle from '@/components/ReadingCandle'
import ReadingProgress from '@/components/ReadingProgress'
import JsonLd from '@/components/JsonLd'
import { LitWindow } from '@/components/NightWindows'
import ShareButtons from '@/components/ShareButtons'
import Stars from '@/components/Stars'
import { articleSchema, breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import {
  formatDate,
  getAllArticles,
  getArticleBySlug,
  getArticleSlugs,
  getRelatedArticles,
  topicSlug,
  windowScene,
} from '@/lib/markdown'
import { sharePicture } from '@/lib/share-picture'
import { absoluteUrl, pageAlternates, siteConfig } from '@/lib/site'

const ARTICLE_BODY_ID = 'article-body'

// Every essay is built ahead of time. Anything else, including the essays
// retired in the move to philosophy, is a plain static 404.
export const dynamicParams = false

export async function generateStaticParams() {
  const slugs = await getArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata(props: PageProps<'/article/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params
  const article = await getArticleBySlug(slug)

  if (!article) {
    return { title: 'Article not found' }
  }

  const url = absoluteUrl(`/article/${article.slug}`)
  const images = article.image ? [sharePicture(article)] : undefined

  return {
    // SERP title prefers the keyword-first seoTitle; social keeps the display title.
    title: article.seoTitle || article.title,
    description: article.excerpt,
    authors: [{ name: siteConfig.author }],
    keywords: article.tags,
    alternates: pageAlternates(url),
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      siteName: siteConfig.name,
      type: 'article',
      locale: 'en_US',
      publishedTime: article.date,
      modifiedTime: article.updated,
      section: article.topic,
      tags: article.tags,
      authors: [siteConfig.author],
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images,
    },
  }
}

export default async function ArticlePage(props: PageProps<'/article/[slug]'>) {
  const { slug } = await props.params
  const article = await getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const url = absoluteUrl(`/article/${article.slug}`)
  const essays = await getAllArticles()
  const related = getRelatedArticles(article, essays)

  return (
    <>
      <JsonLd
        data={[articleSchema(article), breadcrumbSchema(article), faqSchema(article)].filter(
          (schema) => schema !== null
        )}
      />
      <ReadingProgress targetId={ARTICLE_BODY_ID} />
      <LightsComeOn />

      <article>
        {/* Clipped, or the candle's glow would widen the page on a phone. */}
        <header className="on-night bg-night text-moon relative overflow-hidden">
          <Stars sky="title" />
          <div className="relative mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-6 pt-8 pb-36 sm:px-10 sm:pt-16 lg:pb-20 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            {/* The essay's own window, from the building on the homepage. */}
            <div
              aria-hidden="true"
              className="bg-night-deep w-28 p-2.5 md:order-last md:w-60 md:p-5 lg:w-72"
            >
              <div className="aspect-[3/4]">
                <LitWindow scene={windowScene(article.slug, essays)} active />
              </div>
            </div>

            <div>
              <Link
                href={`/archive#${topicSlug(article.topic)}`}
                className="text-lamp text-[0.9375rem] underline-offset-4 hover:underline"
              >
                {article.topic}
              </Link>

              <h1 className="mt-5 font-serif font-medium tracking-[-0.03em] text-[2.4rem] leading-[1.08] text-balance sm:text-[3.5rem]">
                {article.title}
              </h1>

              {/* A poetic title still has to say which question it answers. */}
              {article.question !== article.title && (
                <p className="mt-5 font-serif font-medium tracking-[-0.02em] text-[1.45rem] leading-[1.3] text-balance sm:text-[1.8rem]">
                  {article.question}
                </p>
              )}

              {article.excerpt && (
                <p className="text-moon-muted mt-6 max-w-[38rem] font-serif text-[1.2rem] leading-[1.6] text-pretty sm:text-[1.35rem]">
                  {article.excerpt}
                </p>
              )}

              <p className="text-moon-muted mt-9 text-[0.9375rem] lg:max-w-[29rem]">
                By{' '}
                <Link
                  href="/about"
                  rel="author"
                  className="text-moon decoration-moon-muted hover:decoration-moon underline decoration-1 underline-offset-4"
                >
                  {siteConfig.author}
                </Link>
                , <time dateTime={article.date}>{formatDate(article.date)}</time>
                {article.updated !== article.date && (
                  <>
                    {' '}
                    (updated <time dateTime={article.updated}>{formatDate(article.updated)}</time>)
                  </>
                )}
                . <span className="whitespace-nowrap">{article.readingTime}-minute read.</span>
              </p>
            </div>

            {/* It stands on the paper, just past the end of the byline. */}
            <ReadingCandle className="absolute right-6 bottom-0 w-[5.25rem] sm:right-10 lg:right-[24rem] lg:w-[7.25rem]" />
          </div>
        </header>

        <div className="relative isolate mx-auto max-w-6xl px-6 pt-12 pb-20 sm:px-10 sm:pt-16 sm:pb-28">
          {/* Candlelight on the top of the page, cut off by the edge it stands on. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 -z-10 h-64 overflow-hidden"
          >
            <div className="candle-light absolute -top-44 right-[-8.6rem] h-88 w-[28rem] sm:right-[-8.25rem] lg:right-[13.625rem]" />
          </div>
          <FallingLeaves besideId={ARTICLE_BODY_ID} />
          <div>
            <div
              id={ARTICLE_BODY_ID}
              className="prose prose-neutral prose-omniponder opens-large max-w-[42rem]"
              dangerouslySetInnerHTML={{ __html: article.contentHtml }}
            />
          </div>

          <div className="max-w-[42rem]">
            {article.sources.length > 0 && (
              <section aria-labelledby="sources-heading" className="border-rule mt-20 border-t pt-10">
                <h2
                  id="sources-heading"
                  className="text-ink font-serif font-medium tracking-[-0.02em] text-2xl leading-tight"
                >
                  Sources
                </h2>
                <ul className="text-ink-muted mt-5 grid gap-3 text-[0.9375rem] leading-relaxed">
                  {article.sources.map((source) => (
                    <li key={source.text} className="text-pretty">
                      {source.url ? (
                        <a
                          href={source.url}
                          className="decoration-rule-strong hover:text-rust hover:decoration-rust underline decoration-1 underline-offset-4"
                        >
                          {source.text}
                        </a>
                      ) : (
                        source.text
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Closed until asked, so that nothing talks over the essay's last line. */}
            {article.faq.length > 0 && (
              <section aria-labelledby="faq-heading" className="border-rule mt-14 border-t pt-10">
                <h2
                  id="faq-heading"
                  className="text-ink font-serif font-medium tracking-[-0.02em] text-2xl leading-tight"
                >
                  Common questions
                </h2>
                <div className="mt-4">
                  {article.faq.map((entry) => (
                    <details key={entry.question} className="group border-rule border-b last:border-b-0">
                      <summary className="flex cursor-pointer list-none items-baseline gap-4 py-4 [&::-webkit-details-marker]:hidden">
                        {/* A window that lights up when its answer is open. */}
                        <span
                          aria-hidden="true"
                          className="bg-night group-open:bg-lamp h-3.5 w-2.5 shrink-0 translate-y-px transition-colors duration-500"
                        />
                        <h3 className="text-ink decoration-rust font-serif font-medium tracking-[-0.02em] text-xl leading-snug underline-offset-4 group-hover:underline">
                          {entry.question}
                        </h3>
                      </summary>
                      <p className="text-ink-soft pb-6 pl-6.5 font-serif text-lg leading-[1.6] text-pretty">
                        {entry.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className="border-rule mt-16 border-t pt-10">
              <ShareButtons url={url} />
            </div>

            {related.length > 0 && (
              <section
                aria-labelledby="related-heading"
                className="border-rule mt-12 border-t pt-12"
              >
                <h2
                  id="related-heading"
                  className="text-rust font-serif text-2xl font-medium tracking-[-0.02em]"
                >
                  If you are still awake
                </h2>
                <ul className="mt-5 grid gap-6">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/article/${item.slug}`} className="group block">
                        <h3 className="text-ink decoration-rust font-serif font-medium tracking-[-0.03em] text-[1.65rem] leading-[1.2] text-balance decoration-2 underline-offset-[0.16em] group-hover:underline">
                          {item.question}
                        </h3>
                        <p className="text-ink-muted mt-1.5 text-[0.9375rem]">
                          {item.topic},{' '}
                          <span className="whitespace-nowrap">{item.readingTime}-minute read</span>
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>
    </>
  )
}
