'use client'

import { useEffect, useRef } from 'react'

/** How far from a diagram or a pull-out the shadow begins to fade, in pixels. */
const FADE = 90

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

/**
 * The shadow of a branch on the page beside an essay, as if a tree stood outside
 * the window and the street lamp behind it. It sways a little, and once in a while
 * one leaf lets go. Wide screens only.
 *
 * It stays with the reader, scrolling stirs it like a draught, and it fades before
 * it reaches a diagram or a pull-out, so nothing ever crosses words. With reduced
 * motion it hangs still.
 */
export default function BranchShadow({ besideId }: { besideId: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const air = ref.current
    const essay = document.getElementById(besideId)
    if (!air || !essay) return

    const hasRoom = window.matchMedia('(min-width: 64rem)')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const neighbours = essay.querySelectorAll('.pull-out, p:has(img[src$=".svg"])')
    let frame = 0
    let lastY = window.scrollY
    let lastTime = 0
    let wind = 0

    function draw(now: number) {
      frame = 0
      if (!air || !hasRoom.matches) return

      const box = air.getBoundingClientRect()
      const taken: { top: number; bottom: number }[] = []
      for (const { right, top, bottom } of [...neighbours]
        .map((neighbour) => neighbour.getBoundingClientRect())
        .sort((a, b) => a.top - b.top)) {
        if (right < box.left || top > box.bottom + FADE || bottom < box.top - FADE) continue
        const above = taken.at(-1)
        // Two that stand close together are passed as one.
        if (above && top - above.bottom < FADE * 2.5) above.bottom = Math.max(above.bottom, bottom)
        else taken.push({ top, bottom })
      }
      const stops = taken.map(({ top, bottom }) => {
        const from = Math.round(top - box.top)
        const to = Math.round(bottom - box.top)
        return `#000 ${from - FADE}px, transparent ${from - 24}px, transparent ${to + 24}px, #000 ${to + FADE}px`
      })
      air.style.maskImage = stops.length ? `linear-gradient(${stops.join(', ')})` : ''

      const elapsed = clamp(now - lastTime, 1, 64)
      const speed = clamp((window.scrollY - lastY) / elapsed / 3, -1, 1)
      lastY = window.scrollY
      lastTime = now
      if (still.matches) return
      wind += (speed - wind) * (1 - Math.exp(-elapsed / (Math.abs(speed) > Math.abs(wind) ? 220 : 1400)))
      if (Math.abs(wind) < 0.004) wind = 0
      air.style.setProperty('--wind', wind.toFixed(3))
      if (wind) schedule()
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [besideId])

  return (
    // From just past the 42rem text column to the edge of the window.
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-[calc(50%-50vw)] left-[47rem] -z-10 hidden lg:block print:hidden"
    >
      <div ref={ref} className="sticky top-0 h-svh max-h-full overflow-clip">
        <div className="branch-in-wind" data-depth="far">
          <div className="branch-shadow" />
        </div>
        <div className="branch-in-wind" data-depth="near">
          <div className="branch-shadow" />
        </div>
        <svg viewBox="0 -10 46 20" className="shadow-leaf">
          <path d="M0 0C9 -7.5 27 -8.5 46 1C28 7.5 10 7 0 0Z" />
        </svg>
      </div>
    </div>
  )
}
