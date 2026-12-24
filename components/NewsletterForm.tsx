'use client'

import { useEffect, useRef } from 'react'

const FORM_ID = '22284ce1-fca1-425e-a9f5-c8fd95f588e8'
const LOADER_SRC = 'https://subscribe-forms.beehiiv.com/v3/loader.js'

/**
 * The one sign-up on the site. It lives in the footer, so every page has it and
 * every "Subscribe" link can point at #subscribe on the page it is already on.
 */
export default function NewsletterForm() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    /*
     * The Beehiiv loader builds its iframe next to its own <script> tag, so the
     * tag is created by hand inside the host. It waits until the reader is
     * within a screen or so of the form: most of a long essay should not be
     * spent loading a third party's code.
     */
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const script = document.createElement('script')
        script.src = LOADER_SRC
        script.async = true
        script.setAttribute('data-beehiiv-form', FORM_ID)
        host.appendChild(script)
      },
      { rootMargin: '900px 0px' }
    )
    observer.observe(host)

    return () => {
      observer.disconnect()
      host.replaceChildren()
    }
  }, [])

  return (
    <section
      id="subscribe"
      aria-labelledby="subscribe-heading"
      className="mx-auto grid max-w-6xl scroll-mt-8 gap-8 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-2 md:items-center md:gap-16"
    >
      <div>
        <h2
          id="subscribe-heading"
          className="font-serif font-medium tracking-[-0.03em] text-[2.25rem] leading-[1.08] text-balance sm:text-[2.75rem]"
        >
          Get the next question by email
        </h2>
        <p className="text-moon-muted mt-4 max-w-md font-serif text-lg leading-[1.55] text-pretty">
          The OmniPonder Dispatch brings you each new essay when it is published. It is free, and
          you can unsubscribe with one click.
        </p>
      </div>

      {/*
        Beehiiv sizes its own iframe by script; the minimum keeps the footer from
        jumping. The form inside has rounded corners on a white page, so the
        iframe is rounded to match. `!` is needed: Beehiiv sets its own radius inline.
      */}
      <div ref={hostRef} className="min-h-[4rem] w-full [&_iframe]:[border-radius:9px]!" />
    </section>
  )
}
