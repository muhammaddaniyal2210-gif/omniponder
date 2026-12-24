import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import SocialLinks from '@/components/SocialLinks'
import { CATEGORIES } from '@/lib/categories'
import { aboutSchema } from '@/lib/structured-data'
import { absoluteUrl, siteConfig } from '@/lib/site'

const title = 'About OmniPonder, a Philosophy Journal'
const description =
  'OmniPonder is an independent philosophy journal by Muhammad Daniyal. Each essay takes one deep question about life and works toward an honest answer.'

export const metadata: Metadata = {
  // Already carries the site name, so it opts out of the "| OmniPonder" suffix.
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl('/about') },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/about'),
    siteName: siteConfig.name,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutSchema(description)} />

      <header className="on-night bg-night text-moon">
        <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:px-10 sm:pt-20 sm:pb-24">
          <h1 className="max-w-4xl font-serif font-medium tracking-[-0.03em] text-[2.75rem] leading-[1.03] text-balance sm:text-[4.25rem]">
            Philosophy for people who are already lying awake
          </h1>
          <p className="text-moon-muted mt-6 max-w-xl font-serif text-xl leading-[1.55] text-pretty">
            OmniPonder is an independent journal. Each essay takes one hard question about being
            alive and works toward an answer you can use or argue with.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="prose prose-neutral prose-omniponder max-w-[42rem] pt-10 sm:pt-14">
          <p>
            Most people meet philosophy at night. The house is quiet, the phone is face down, and a
            question turns up that has nothing to do with tomorrow. Why am I here at all? Would I
            still be me with a different childhood? If nobody ever found out, would it still be
            wrong?
          </p>
          <p>
            People have been working on these questions for thousands of years, and much of what
            they wrote is hard going. OmniPonder reads it, sets it beside what psychology and
            neuroscience have found since, and writes it up for someone with no background in
            either.
          </p>

          <h2>How an essay works</h2>
          <p>
            Each one takes a side. It argues for an answer, then gives you the strongest case
            against that answer, because a view that has never met a good objection is only a mood.
            Where nobody knows, the essay says so.
          </p>
          <p>
            Thinkers and studies are named in the text so that you can look them up yourself. If you
            find a mistake, please <a href="#contact">write and say so</a>.
          </p>

          <h2>What it covers</h2>
          <ul>
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <strong>{category.name}.</strong> {category.description}
              </li>
            ))}
          </ul>

          <h2>When a question gets heavy</h2>
          <p>
            Some of these essays are about death, regret and whether life is worth it. If one of
            them stops being interesting and starts to hurt, put it down and talk to someone you
            trust. <a href="https://findahelpline.com">Find A Helpline</a> lists free, confidential
            support in many countries.
          </p>
        </div>

        <section
          aria-labelledby="author-heading"
          className="border-rule mt-16 grid gap-8 border-t py-16 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-12 sm:py-20"
        >
          <Image
            src="/images/author-profile.jpg"
            alt="Muhammad Daniyal"
            width={560}
            height={560}
            sizes="(min-width: 640px) 14rem, 9rem"
            className="h-36 w-36 object-cover sm:h-56 sm:w-56"
          />
          <div className="max-w-xl">
            <h2
              id="author-heading"
              className="text-ink font-serif font-medium tracking-[-0.03em] text-[2rem] leading-tight"
            >
              Muhammad Daniyal
            </h2>
            <p className="text-ink-soft mt-4 font-serif text-lg leading-[1.65] text-pretty">
              Muhammad Daniyal is a thinker, researcher and writer, and the founder and editor of
              OmniPonder. An International Relations graduate, he is drawn above all to deep
              philosophy: why we exist, what makes a self, and how to tell right from wrong. He
              started OmniPonder to bridge the gap between academic analysis and everyday
              curiosity.
            </p>
            <SocialLinks size="md" label="Muhammad Daniyal social accounts" className="mt-5" />
          </div>
        </section>

        <p className="border-rule border-t pt-10 pb-20">
          <Link
            href="/archive"
            className="bg-night text-moon hover:bg-ink inline-block px-6 py-3.5 text-[0.9375rem] font-medium transition-colors"
          >
            Read the essays
          </Link>
        </p>
      </div>
    </>
  )
}
