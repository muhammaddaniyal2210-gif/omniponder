'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

/** How far from a diagram or a pull-out a leaf begins to fade, in pixels. */
const FADE = 90

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

type Leaf = {
  /** Where it falls, across the space beside the text, and where it lies when nothing may move. */
  x: number
  rest: number
  /** Width in rem. Near leaves are larger, stronger and feel the wind more. */
  size: number
  near: number
  shape: 'broad' | 'narrow'
  colour: 'rust' | 'gold' | 'brown'
  /** Seconds to cross the screen, and how far into that fall it already is. */
  fall: number
  fallen: number
  /** One swing from side to side: seconds, and half its width in rem. */
  swing: number
  reach: number
  angle: number
  /** Seconds to turn over. */
  turn: number
}

const leaves: Leaf[] = [
  { x: 17, rest: 18, size: 2.1, near: 0.8, shape: 'broad', colour: 'rust', fall: 27, fallen: 6, swing: 3.4, reach: 2.4, angle: 38, turn: 14 },
  { x: 63, rest: 6, size: 1.5, near: 0.4, shape: 'narrow', colour: 'gold', fall: 37, fallen: 32, swing: 2.9, reach: 1.7, angle: -52, turn: 12 },
  { x: 41, rest: 40, size: 2.6, near: 1, shape: 'broad', colour: 'gold', fall: 24, fallen: 14, swing: 3.9, reach: 3, angle: -24, turn: 17 },
  { x: 80, rest: 29, size: 1.8, near: 0.6, shape: 'broad', colour: 'brown', fall: 31, fallen: 10, swing: 3.2, reach: 2, angle: 70, turn: 13 },
  { x: 27, rest: 66, size: 1.35, near: 0.3, shape: 'narrow', colour: 'rust', fall: 41, fallen: 25, swing: 2.7, reach: 1.4, angle: 20, turn: 11 },
  { x: 71, rest: 58, size: 2.2, near: 0.85, shape: 'narrow', colour: 'rust', fall: 26, fallen: 21, swing: 3.6, reach: 2.6, angle: 48, turn: 16 },
  { x: 52, rest: 82, size: 1.6, near: 0.5, shape: 'broad', colour: 'gold', fall: 34, fallen: 1, swing: 3, reach: 1.8, angle: -75, turn: 12.5 },
  { x: 8, rest: 50, size: 1.4, near: 0.35, shape: 'broad', colour: 'brown', fall: 38, fallen: 33, swing: 2.8, reach: 1.3, angle: 105, turn: 15 },
]

function LeafSide({ shape, className }: { shape: Leaf['shape']; className: string }) {
  return (
    <svg viewBox="0 0 40 66" className={`leaf-side ${className}`}>
      {shape === 'broad' ? (
        <>
          <path d="M20 2C30 11 35.5 23 33.5 35.5C32 45 26.5 51 20 54C13.5 51 8 45 6.5 35.5C4.5 23 10 11 20 2Z" />
          <path d="M20 53C19.8 57.5 21 61.5 23.6 64.5" className="leaf-stalk" />
          <path
            d="M20 9V53M20 21L27.5 14.5M20 21L12.5 14.5M20 31L31 23.5M20 31L9 23.5M20 41L30 34.5M20 41L10 34.5"
            className="leaf-veins"
          />
        </>
      ) : (
        <>
          <path d="M24 2C32.5 16 31 40 18.5 55C8.5 42 9.5 17 24 2Z" />
          <path d="M18.5 54C17.4 58 17.6 61.5 19.4 64.5" className="leaf-stalk" />
          <path
            d="M23.6 9C24.6 25 23 41 18.5 54M24 23L28.8 18M24 23L17.6 19.4M23.2 34L29 28.4M23.2 34L14.4 30.4M21.4 44L26 40M21.4 44L14 41"
            className="leaf-veins"
          />
        </>
      )}
    </svg>
  )
}

/**
 * Leaves that never stop falling in the empty space beside an essay, on screens
 * wide enough to have one. They are few and slow, and now and then one turns over
 * and shows its pale side.
 *
 * The space stays with the reader, so they are there at every line. Scrolling
 * stirs them like a draught. They fade before they reach a diagram or a pull-out,
 * so nothing ever crosses words. With reduced motion they lie still.
 */
export default function FallingLeaves({ besideId }: { besideId: string }) {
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
      wind += (speed - wind) * (1 - Math.exp(-elapsed / (Math.abs(speed) > Math.abs(wind) ? 160 : 900)))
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
      <div ref={ref} className="falling-leaves sticky top-0 h-svh max-h-full overflow-clip">
        {leaves.map((leaf) => (
          <div
            key={leaf.x}
            className="leaf"
            data-colour={leaf.colour}
            style={
              {
                left: `${leaf.x}%`,
                width: `${leaf.size}rem`,
                opacity: 0.45 + leaf.near * 0.45,
                '--near': leaf.near,
                '--rest': `${leaf.rest}%`,
                '--fall': `${leaf.fall}s`,
                '--fallen': `${-leaf.fallen}s`,
                '--swing': `${leaf.swing}s`,
                '--reach': `${leaf.reach}rem`,
                '--angle': `${leaf.angle}deg`,
                '--turn': `${leaf.turn}s`,
              } as CSSProperties
            }
          >
            <div className="leaf-in-wind">
              <div className="leaf-swings">
                <div className="leaf-turns">
                  <LeafSide shape={leaf.shape} className="leaf-front" />
                  <LeafSide shape={leaf.shape} className="leaf-back" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
