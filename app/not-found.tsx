import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'There is no page at this address.',
  robots: { index: false, follow: true },
  // The root layout points canonicals at the homepage; a missing page must not.
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[45rem] px-6 py-20 sm:py-28">
      <h1 className="text-ink font-serif font-medium tracking-[-0.03em] text-[2.75rem] leading-[1.05] text-balance sm:text-[3.75rem]">
        There is no page at this address
      </h1>
      <p className="text-ink-soft mt-6 font-serif text-xl leading-[1.55] text-pretty">
        OmniPonder used to publish essays on politics, economics and science. It is now only about
        philosophy, so those older essays have been taken down. If you followed a link to one of
        them, that is why you are here.
      </p>
      <Link
        href="/archive"
        className="bg-night text-moon hover:bg-ink mt-9 inline-block px-6 py-3.5 text-[0.9375rem] font-medium transition-colors"
      >
        See the essays
      </Link>
    </div>
  )
}
