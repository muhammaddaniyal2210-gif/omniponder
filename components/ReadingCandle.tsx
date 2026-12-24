'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * A candle in an old brass holder, standing on the edge of the page. It is out
 * when the reader arrives and catches once, the first time they scroll with it
 * in view: they have come in, and this is the light they read by.
 *
 * Without scripts, or with reduced motion, it is simply lit (see globals.css).
 */
export default function ReadingCandle({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [lit, setLit] = useState(false)

  useEffect(() => {
    if (lit) return
    let frame = 0

    function check() {
      frame = 0
      const candle = ref.current
      if (!candle || window.scrollY <= 0) return
      if (candle.getBoundingClientRect().bottom < window.innerHeight * 0.96) setLit(true)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(check)
    }

    // Covers a reader who returns to the middle of an essay.
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
    }
  }, [lit])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-lit={lit || undefined}
      className={`candle pointer-events-none ${className}`}
    >
      <div className="candle-glow absolute top-[28%] left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2" />
      <svg viewBox="0 0 120 150" className="relative block w-full overflow-visible">
        {/* A thread of smoke as the wick takes. */}
        <path
          d="M60 24C52 8 70 -4 62 -22C55 -38 70 -48 63 -66C59 -77 66 -84 64 -92"
          pathLength="1"
          className="candle-smoke stroke-moon-muted"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Holder: finger ring, dish, socket. */}
        <circle cx="106" cy="127" r="9" className="stroke-night-line" strokeWidth="4" fill="none" />
        <path
          d="M13 134H107C104 145 93 150 78 150H42C27 150 16 145 13 134Z"
          className="fill-night-line"
        />
        <path d="M49 116H71V134H49Z" className="fill-night-line" />
        <path d="M45 113H75V118H45Z" className="fill-night-line" />

        {/* Wax, with one old run down its side. */}
        <path
          d="M52 63C52 60 56 61 60 61C64 61 68 60 68 63V113H52Z"
          className="fill-moon-muted"
        />
        <path d="M66 64H69.5C71.5 70 71 82 70.5 88A2.4 2.4 0 0 1 66 88Z" className="fill-moon-muted" />
        <path d="M60 62V53" className="stroke-night-line" strokeWidth="1.8" strokeLinecap="round" />

        {/* What the light touches: the top of the wax and the brass rims. */}
        <g className="candle-warmth">
          <path d="M52 63C52 60 56 61 60 61C64 61 68 60 68 63V113H52Z" fill="url(#candle-wax)" />
          <path
            d="M66 64H69.5C71.5 70 71 82 70.5 88A2.4 2.4 0 0 1 66 88Z"
            fill="url(#candle-wax)"
          />
          <path d="M45 113H75V114.6H45ZM13 134H107L106.4 136H13.6Z" className="fill-lamp-low" />
          <path
            d="M99.5 121A9 9 0 0 1 112 120.5"
            className="stroke-lamp-low"
            strokeWidth="1.6"
            fill="none"
          />
        </g>

        <g className="candle-flame">
          <path
            d="M60 58C50.5 53 51.5 40 60 22C68.5 40 69.5 53 60 58Z"
            className="fill-lamp"
          />
          <path
            d="M60 57C54.8 53.6 55.8 45 60 35C64.2 45 65.2 53.6 60 57Z"
            className="fill-paper"
          />
        </g>

        <defs>
          <linearGradient id="candle-wax" x1="0" y1="61" x2="0" y2="113" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--color-lamp)" />
            <stop offset="0.35" stopColor="var(--color-paper)" />
            <stop offset="1" stopColor="var(--color-paper-deep)" stopOpacity="0.55" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
