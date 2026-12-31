import Link from 'next/link'
import Image from 'next/image'
import LightsComeOn from '@/components/LightsComeOn'
import LitLink from '@/components/LitLink'
import NightHero from '@/components/NightHero'
import Stars from '@/components/Stars'
import {
  formatDate,
  getAllArticles,
  imageClass,
  pickHomeFeature,
  windowScene,
  type ArticleMeta,
} from '@/lib/markdown'
import { CATEGORIES } from '@/lib/categories'

/** How many essays the homepage lists under the lead before handing over to the index. */
const LISTED = 6

function LeadEssay({ essay }: { essay: ArticleMeta }) {
  const href = `/article/${essay.slug}`
  const tall = essay.imageHeight > essay.imageWidth

  return (
    <section
      aria-labelledby="latest-heading"
      className={`grid items-center gap-10 py-16 sm:py-24 lg:gap-16 ${
        tall
          ? 'md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]'
          : 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]'
      }`}
    >
      {essay.image && (
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          <Image
            src={essay.image}
            alt=""
            width={essay.imageWidth}
            height={essay.imageHeight}
            sizes={tall ? '(min-width: 768px) 27rem, 100vw' : '(min-width: 1024px) 38rem, 100vw'}
            className={`${imageClass(essay.image)} h-auto w-full`}
          />
        </Link>
      )}

      <div>
        <p className="text-ink-muted text-[0.9375rem]">
          Latest essay, <time dateTime={essay.date}>{formatDate(essay.date)}</time>
        </p>
        <h2
          id="latest-heading"
          className="text-ink mt-4 font-serif font-medium tracking-[-0.03em] text-[2.4rem] leading-[1.06] text-balance sm:text-[3.1rem]"
        >
          <Link
            href={href}
            className="decoration-rust hover:underline decoration-2 underline-offset-[0.14em]"
          >
            {essay.title}
          </Link>
        </h2>
        <p className="text-ink-soft mt-6 max-w-xl font-serif text-xl leading-[1.55] text-pretty">
          {essay.excerpt}
        </p>
        <LitLink href={href} destination={essay.title} className="mt-8">
          Come in, the light is on
        </LitLink>
      </div>
    </section>
  )
}

export default async function HomePage() {
  const essays = await getAllArticles()
  // Newest leads unless an essay opts in with `featured: true`.
  const lead = pickHomeFeature(essays)
  const more = essays.filter((essay) => essay.slug !== lead?.slug).slice(0, LISTED)
  const hasMore = essays.length > more.length + 1
  const subjectsWithEssays = new Set(essays.map((essay) => essay.topic))

  return (
    <>
      <LightsComeOn />
      <NightHero
        essays={essays.map(({ slug, question }) => ({
          slug,
          question,
          scene: windowScene(slug, essays),
        }))}
      >
        <h1 className="max-w-xl font-serif font-medium tracking-[-0.03em] text-[2.75rem] leading-[1.02] text-balance sm:text-[3.75rem] lg:text-[4.25rem]">
          Essays for the questions that keep you awake
        </h1>
        <p className="text-moon-muted mt-6 max-w-lg font-serif text-lg leading-[1.6] text-pretty">
          OmniPonder is a philosophy journal about being alive: why you exist at all, whether you
          choose who you become, and what makes an act wrong.
        </p>
      </NightHero>

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {lead && <LeadEssay essay={lead} />}

        {more.length > 0 && (
          <section aria-labelledby="more-heading" className="border-rule border-t py-16 sm:py-20">
            <h2
              id="more-heading"
              className="text-rust font-serif text-2xl font-medium tracking-[-0.02em]"
            >
              If you are still awake
            </h2>
            <ul className="mt-6">
              {more.map((essay) => (
                <li key={essay.slug} className="border-rule border-b last:border-b-0">
                  <Link
                    href={`/article/${essay.slug}`}
                    className="group grid gap-x-12 gap-y-5 py-9 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-center lg:gap-x-16"
                  >
                    {essay.image && (
                      <Image
                        src={essay.image}
                        alt=""
                        width={essay.imageWidth}
                        height={essay.imageHeight}
                        sizes="(min-width: 768px) 20rem, 100vw"
                        // Cut where the essay's share picture is cut, so no face is lost.
                        style={{ objectPosition: `50% ${essay.imageFocus}%` }}
                        className={`${imageClass(essay.image)} aspect-[16/10] h-auto w-full object-cover`}
                      />
                    )}
                    <div>
                      <h3 className="text-ink decoration-rust font-serif font-medium tracking-[-0.03em] text-[1.75rem] leading-[1.18] text-balance decoration-2 underline-offset-[0.16em] group-hover:underline sm:text-[2.25rem]">
                        {essay.question}
                      </h3>
                      {essay.question !== essay.title && (
                        <p className="text-ink-soft mt-3 font-serif text-xl leading-snug italic text-pretty">
                          {essay.title}
                        </p>
                      )}
                      <p className="text-ink-muted mt-3 text-[0.9375rem]">
                        {essay.topic},{' '}
                        <span className="whitespace-nowrap">{essay.readingTime}-minute read</span>
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            {hasMore && (
              <Link
                href="/archive"
                className="text-ink decoration-rule-strong hover:decoration-ink mt-8 inline-block text-[0.9375rem] font-medium underline underline-offset-4"
              >
                All of Aporia
              </Link>
            )}
          </section>
        )}
      </div>

      {/* On night, because lamp yellow cannot be read on the paper. It runs into the footer. */}
      <section
        aria-labelledby="subjects-heading"
        className="on-night bg-night text-moon relative -mb-px"
      >
        <Stars sky="subjects" />
        <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
          <div className="border-night-line border-b py-16 sm:py-24">
            <h2
              id="subjects-heading"
              className="font-serif font-medium tracking-[-0.03em] text-[2rem] leading-tight text-balance sm:text-[2.5rem]"
            >
              Five things we keep coming back to
            </h2>
            <dl className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2">
              {CATEGORIES.map((category) => (
                <div key={category.slug}>
                  <dt className="text-lamp font-serif text-[1.6rem] font-medium tracking-[-0.02em]">
                    {subjectsWithEssays.has(category.name) ? (
                      <Link
                        href={`/archive#${category.slug}`}
                        className="decoration-lamp-low hover:decoration-lamp underline decoration-1 underline-offset-[0.2em]"
                      >
                        {category.name}
                      </Link>
                    ) : (
                      category.name
                    )}
                  </dt>
                  <dd className="text-moon-muted mt-2 max-w-md font-serif text-lg leading-[1.5] text-pretty">
                    {category.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}
