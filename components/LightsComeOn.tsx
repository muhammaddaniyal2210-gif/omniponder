'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const PICTURES = '.artwork, .plate'
const RISERS = '.lit-link, .pull-out, .rises'

/**
 * Wakes a page as the reader comes down it, once for each thing. A picture is a
 * dark room until it is on screen, and then its light comes up. The way into an
 * essay, and an essay's one large line, rise into place.
 *
 * A picture that is never woken is only dim, and nothing else is held back until
 * this has run, so a page without scripts loses nothing (see globals.css).
 */
export default function LightsComeOn() {
  const pathname = usePathname()

  useEffect(() => {
    const wake = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue
        delete target.dataset.below
        target.dataset.woken = ''
        observer.unobserve(target)
      }
    }

    const pictures = new IntersectionObserver(wake, { threshold: 0.35 })
    for (const picture of document.querySelectorAll(PICTURES)) pictures.observe(picture)

    const risers = new IntersectionObserver(wake, { rootMargin: '0px 0px -6% 0px', threshold: 0.5 })
    for (const riser of document.querySelectorAll<HTMLElement>(RISERS)) {
      // Whatever the reader can already see stays where it is.
      if (riser.getBoundingClientRect().top < window.innerHeight) continue
      // The footer stays while the page above it changes, so it may have risen before.
      delete riser.dataset.woken
      riser.dataset.below = ''
      risers.observe(riser)
    }

    return () => {
      pictures.disconnect()
      risers.disconnect()
    }
  }, [pathname])

  return null
}
