import type { Metadata } from 'next'
import LitLink from '@/components/LitLink'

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
      <h1 className="text-ink font-title text-[3.3rem] leading-none text-balance sm:text-[4.5rem]">
        There is no page at this address
      </h1>
      <p className="text-ink-soft mt-6 font-serif text-[1.45rem] leading-[1.45] text-pretty">
        OmniPonder used to publish essays on politics, economics and science. It is now only about
        philosophy, so those older essays have been taken down. If you followed a link to one of
        them, that is why you are here.
      </p>
      <LitLink href="/archive" destination="all the essays" className="mt-9">
        Come in, the lights are on
      </LitLink>
    </div>
  )
}
