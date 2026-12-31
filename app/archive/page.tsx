import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import LightsComeOn from '@/components/LightsComeOn'
import Stars from '@/components/Stars'
import { formatDate, getAllArticles, groupByTopic } from '@/lib/markdown'
import { categoryDescription } from '@/lib/categories'
import { essayIndexSchema } from '@/lib/structured-data'
import { absoluteUrl, pageAlternates, siteConfig } from '@/lib/site'

// The wording people type. The essays below each answer one such question.
const title = 'Deep Philosophical Questions That Keep You Up at Night'
const description =
  'Deep philosophical questions about life, time, free will, right and wrong, and AI. Each has an essay of its own. Begin with one you have already asked yourself.'

export const metadata: Metadata = {
  title,
  description,
  alternates: pageAlternates(absoluteUrl('/archive')),
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: absoluteUrl('/archive'),
    siteName: siteConfig.name,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ${siteConfig.name}`,
    description,
  },
}

export default async function EssaysPage() {
  const essays = await getAllArticles()
  const groups = groupByTopic(essays)

  return (
    <>
      <JsonLd data={essayIndexSchema(essays, description)} />

      <LightsComeOn />
      <header className="on-night bg-night text-moon relative">
        <Stars sky="list" />
        <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-16 sm:px-10 sm:pt-20 sm:pb-24">
          <h1 className="max-w-3xl font-serif font-medium tracking-[-0.03em] text-[2.75rem] leading-[1.03] text-balance sm:text-[4.25rem]">
            Every question so far
          </h1>
          <p className="text-moon-muted mt-6 max-w-xl font-serif text-xl leading-[1.55] text-pretty">
            Each essay takes one question and works toward an answer. Start with whichever one you
            have already asked yourself.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {groups.map((group) => (
          <section
            key={group.slug}
            id={group.slug}
            aria-labelledby={`${group.slug}-heading`}
            className="border-rule grid scroll-mt-8 gap-x-16 gap-y-8 border-b py-14 last:border-b-0 sm:py-20 lg:grid-cols-[17rem_minmax(0,1fr)]"
          >
            {/* A lit sign: lamp yellow needs night behind it. */}
            <div className="on-night bg-night self-start px-6 py-6 sm:px-7 sm:py-7">
              <h2
                id={`${group.slug}-heading`}
                className="text-lamp font-serif text-2xl font-medium tracking-[-0.02em]"
              >
                {group.topic}
              </h2>
              <p className="text-moon-muted mt-2 max-w-md font-serif text-lg leading-[1.5] text-pretty">
                {categoryDescription(group.topic)}
              </p>
            </div>

            <ul className="grid gap-12">
              {group.articles.map((essay) => (
                <li key={essay.slug}>
                  <Link href={`/article/${essay.slug}`} className="group block">
                    <h3 className="text-ink decoration-rust max-w-2xl font-serif font-medium tracking-[-0.03em] text-[2rem] leading-[1.12] text-balance decoration-2 underline-offset-[0.14em] group-hover:underline sm:text-[2.6rem]">
                      {essay.question}
                    </h3>
                    <p className="text-ink-soft mt-4 max-w-2xl font-serif text-lg leading-[1.55] text-pretty">
                      {essay.excerpt}
                    </p>
                    <p className="text-ink-muted mt-3 text-[0.9375rem]">
                      <time dateTime={essay.date}>{formatDate(essay.date)}</time>,{' '}
                      <span className="whitespace-nowrap">{essay.readingTime}-minute read</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
