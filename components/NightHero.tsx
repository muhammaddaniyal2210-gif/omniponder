'use client'

import {
  useState,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import Link from 'next/link'
import { DarkWindow, LitWindow } from '@/components/NightWindows'
import Moon from '@/components/Moon'
import Stars from '@/components/Stars'
import StreetLamp from '@/components/StreetLamp'

export type HeroEssay = {
  slug: string
  question: string
  /** Which drawing is behind the glass. */
  scene: number
}

const COLUMNS = 6
const ROWS = 5
const PANES = COLUMNS * ROWS

/**
 * Which pane each essay lights, oldest essay first, so an essay keeps its
 * window for good and every new one switches on another. Spread by hand: the
 * first few must look scattered, and sit high enough to show on a phone before
 * any scrolling.
 */
const PANE_ORDER = [
  15, 4, 7, 11, 20, 1, 25, 17, 9, 28, 12, 22, 3, 18, 14, 27, 6, 24, 0, 21, 10, 29, 13, 5, 23, 8, 26,
  2, 19, 16,
]

/** Fixed variety for the unlit panes. */
const DARK_KINDS = [
  0, 1, 0, 2, 0, 3, 2, 0, 0, 1, 0, 0, 0, 3, 1, 0, 0, 2, 1, 0, 2, 0, 3, 0, 0, 2, 0, 1, 0, 0,
]

type NightHeroProps = {
  /** Newest first, as everywhere else. */
  essays: HeroEssay[]
  children: ReactNode
}

export default function NightHero({ essays, children }: NightHeroProps) {
  const [activeSlug, setActiveSlug] = useState(essays[0]?.slug)
  const active = essays.find((essay) => essay.slug === activeSlug) ?? essays[0]

  const byPane = new Map(
    essays
      .slice(0, PANES)
      .reverse()
      .map((essay, order) => [PANE_ORDER[order], { essay, order }])
  )

  /*
   * A mouse shows the question on hover and opens the essay on click. A finger
   * has no hover, so its first tap shows the question and its second opens it.
   */
  function onPointerEnter(event: PointerEvent, slug: string) {
    if (event.pointerType === 'mouse') setActiveSlug(slug)
  }

  function onFocus(event: FocusEvent, slug: string) {
    if (event.currentTarget.matches(':focus-visible')) setActiveSlug(slug)
  }

  function onClick(event: MouseEvent, slug: string) {
    if (slug === active?.slug || event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    setActiveSlug(slug)
  }

  return (
    <section className="on-night bg-night text-moon relative overflow-hidden">
      <Stars sky="street" />
      <div aria-hidden="true" className="shooting-star" />
      <div className="relative mx-auto grid max-w-6xl px-6 sm:px-10 lg:min-h-[40rem] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="lamp-lit-words flex flex-col justify-center pt-10 pb-24 sm:pt-16 lg:py-20">
          {children}

          {active && (
            <div className="mt-10 lg:mt-14">
              <p className="text-moon-muted text-[0.9375rem]">
                Every lit window is an essay. This one asks:
              </p>
              {/* Two lines are reserved so the page holds still as questions change. */}
              <p className="mt-3 min-h-[2lh] max-w-lg font-serif font-medium tracking-[-0.03em] text-[1.65rem] leading-[1.25] text-pretty sm:text-[1.95rem]">
                <Link
                  href={`/article/${active.slug}`}
                  className="text-lamp decoration-lamp-low hover:decoration-lamp underline decoration-1 underline-offset-[0.22em]"
                >
                  {active.question}
                </Link>
              </p>
            </div>
          )}
        </div>

        {/* The building runs off the bottom of the hero, like any building seen from the street. */}
        <div className="relative self-end lg:h-full">
          <Moon className="-top-[4.9rem] left-[40%] w-9 lg:top-11 lg:left-[-4.25rem] lg:w-12 xl:left-[-5rem] xl:w-14" />
          {/* On a wide screen it leaves the corner of the street to the lamp. */}
          <div className="bg-night-deep relative lg:absolute lg:top-20 lg:right-[4.75rem] lg:bottom-0 lg:left-0 xl:right-[6.5rem]">
            <div
              aria-hidden="true"
              className="bg-night-deep absolute -top-3 right-[-0.5rem] left-[-0.5rem] h-3"
            />
            <div
              aria-hidden="true"
              className="bg-night-deep absolute -top-11 left-[14%] h-8 w-14 sm:w-16 lg:right-[14%] lg:left-auto"
            />
            <div
              aria-hidden="true"
              className="bg-night-deep absolute -top-20 left-[18%] hidden h-[4.25rem] w-[3px] lg:block"
            />
            <ul
              aria-label="Essays"
              className="grid grid-cols-6 gap-x-3 gap-y-5 px-4 pt-7 sm:gap-x-5 sm:gap-y-8 sm:px-7 sm:pt-9"
            >
              {Array.from({ length: PANES }, (_, pane) => {
                const lit = byPane.get(pane)
                if (!lit) {
                  return (
                    <li key={pane} aria-hidden="true" className="aspect-[3/4]">
                      <DarkWindow kind={DARK_KINDS[pane]} />
                    </li>
                  )
                }
                const { essay, order } = lit
                const isActive = essay.slug === active?.slug
                return (
                  <li key={pane} className="bg-night-pane aspect-[3/4]">
                    <Link
                      href={`/article/${essay.slug}`}
                      aria-label={essay.question}
                      onPointerEnter={(event) => onPointerEnter(event, essay.slug)}
                      onFocus={(event) => onFocus(event, essay.slug)}
                      onClick={(event) => onClick(event, essay.slug)}
                      style={{ '--order': order } as React.CSSProperties}
                      className={`window-light relative block h-full w-full after:absolute after:-inset-x-1.5 after:-inset-y-2.5 ${
                        isActive ? 'outline-lamp outline-2 outline-offset-4' : ''
                      }`}
                    >
                      <LitWindow scene={essay.scene} active={isActive} />
                    </Link>
                  </li>
                )
              })}
            </ul>
            {/* On a phone the post runs between the last two columns of windows and hides
                none of them; with more room the lamp stands at the corner of the building,
                on the side away from the words. */}
            <StreetLamp className="absolute -top-[5.75rem] right-[calc(1.375rem+(100%-5.75rem)/6)] bottom-0 translate-x-1/2 sm:right-[calc(2.375rem+(100%-9.75rem)/6)] lg:top-[20%] lg:right-[-4.75rem] lg:translate-x-0 xl:top-[14%] xl:right-[-6.5rem] xl:w-[4.75rem]" />
          </div>
        </div>
      </div>
    </section>
  )
}
