'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { moveInWind } from '@/lib/branch-in-wind'

/** How far from a diagram or a pull-out a falling leaf begins to fade, in pixels. */
const FADE = 90

/** How far one of them comes over the branch before all of it is gone, as a share of its height. */
const GONE = 0.24

/** The ends of the twigs in the picture, as fractions of its width and height. */
const TWIGS = [
  [0.26, 0.41], [0.29, 0.49], [0.29, 0.59], [0.33, 0.37], [0.36, 0.68], [0.41, 0.74],
  [0.41, 0.09], [0.46, 0.65], [0.53, 0.48], [0.6, 0.58], [0.69, 0.62], [0.74, 0.51],
  [0.81, 0.35], [0.87, 0.42],
] as const

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))
const between = (low: number, high: number) => low + Math.random() * (high - low)

/**
 * Lets one leaf go from the end of a twig. It swings from side to side and turns over
 * on its way down through the empty space, and is gone before the foot of the window.
 */
function dropLeaf(air: HTMLElement, branch: HTMLElement, wind: number) {
  const space = air.getBoundingClientRect()
  const from = branch.getBoundingClientRect()
  if (!from.width) return

  const [twigX, twigY] = TWIGS[Math.floor(Math.random() * TWIGS.length)]
  const startX = from.left - space.left + twigX * from.width
  const startY = twigY * from.height
  const fall = space.height - startY
  // It keeps to the space beside the text, wherever the wind takes it.
  const drift =
    clamp(startX + between(-0.3, 0.12) * space.width - wind * 80, 0.12 * space.width, 0.88 * space.width) -
    startX
  const swings = Math.max(1.4, fall / between(170, 230))
  const reach = between(0.045, 0.08) * space.width
  const side = Math.random() < 0.5 ? 1 : -1
  const lean = 180 + between(-35, 35)
  const turns = between(0.6, 1.3) * side

  const leaf = document.createElement('span')
  leaf.className = 'loose-leaf'
  leaf.style.setProperty('--leaf', String(Math.floor(Math.random() * 5)))
  const body = document.createElement('span')
  body.append(document.createElement('i'), document.createElement('i'))
  leaf.append(body)
  air.append(leaf)

  const steps = 120
  const way: Keyframe[] = []
  const turning: Keyframe[] = []
  for (let step = 0; step <= steps; step++) {
    const t = step / steps
    const swing = t * swings * Math.PI * 2
    // It lets go slowly, hangs on the air at the end of each swing, and slips down between them.
    const down = t ** 1.25 - (Math.sin(swing * 2) * 0.5) / (swings * Math.PI * 4)
    const free = Math.min(1, t * 6)
    const x = startX + drift * t + Math.sin(swing) * side * reach * free
    const y = startY + fall * Math.max(0, down)
    way.push({
      transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
      opacity: Math.min(1, t * 25, (1 - t) * 7),
    })
    turning.push({
      transform:
        `rotate(${(lean + Math.cos(swing) * side * 36 * free + t * 60 * side).toFixed(1)}deg) ` +
        `rotateX(${(turns * 360 * t * free).toFixed(1)}deg) ` +
        `rotateY(${(Math.sin(swing) * 38 * free).toFixed(1)}deg)`,
    })
  }
  const duration = fall * between(13, 17)
  body.animate(turning, { duration, fill: 'both' })
  leaf
    .animate(way, { duration, fill: 'both' })
    .finished.catch(() => undefined)
    .then(() => leaf.remove())
}

/**
 * An autumn branch that reaches onto the page beside an essay from the top corner of
 * the window, in low evening sun, with its shade on the paper behind it. Wide screens
 * only. Its leaves stir, scrolling moves it like a gust, and at no fixed time one leaf
 * lets go, or two.
 *
 * It stays with the reader, and it is gone while a diagram or a pull-out passes, so
 * nothing ever crosses words. With reduced motion it is a picture and hangs still.
 */
export default function AutumnBranch({ besideId }: { besideId: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const air = ref.current
    const essay = document.getElementById(besideId)
    const branch = air?.querySelector<HTMLElement>('.autumn-branch')
    const picture = branch?.querySelector('img')
    const canvas = branch?.querySelector('canvas')
    if (!air || !essay || !branch || !picture || !canvas) return

    const hasRoom = window.matchMedia('(min-width: 64rem)')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const neighbours = essay.querySelectorAll('.pull-out, p:has(img[src$=".svg"])')
    let frame = 0
    let lastY = window.scrollY
    let lastTime = 0
    let wind = 0

    function draw(now: number) {
      frame = 0
      if (!air || !branch || !hasRoom.matches) return

      const box = air.getBoundingClientRect()
      const bough = branch.getBoundingClientRect()
      const taken: { top: number; bottom: number }[] = []
      let passing = 0
      for (const { right, top, bottom } of [...neighbours]
        .map((neighbour) => neighbour.getBoundingClientRect())
        .sort((a, b) => a.top - b.top)) {
        if (right < box.left || top > box.bottom + FADE || bottom < box.top - FADE) continue
        if (right > bough.left) {
          passing = Math.max(passing, Math.min(bough.bottom - top, bottom - bough.top) / bough.height)
        }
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
      // Half a branch looks broken, so all of it goes while they pass, and comes back after.
      branch.style.opacity = String(1 - clamp(passing / GONE, 0, 1))

      const elapsed = clamp(now - lastTime, 1, 64)
      const speed = clamp((window.scrollY - lastY) / elapsed / 3, -1, 1)
      lastY = window.scrollY
      lastTime = now
      wind += (speed - wind) * (1 - Math.exp(-elapsed / (Math.abs(speed) > Math.abs(wind) ? 260 : 1500)))
      if (Math.abs(wind) < 0.004) wind = 0
      if (wind) schedule()
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    let onScreen = false
    const watch = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
    })
    watch.observe(branch)

    let nextLeaf = window.setTimeout(leafFalls, between(3000, 6000))
    function leafFalls() {
      if (air && branch && onScreen && !still.matches && document.visibilityState === 'visible') {
        dropLeaf(air, branch, wind)
        if (Math.random() < 0.3) window.setTimeout(dropLeaf, between(700, 2600), air, branch, wind)
      }
      nextLeaf = window.setTimeout(leafFalls, between(9000, 26000))
    }

    const stopWind = moveInWind(picture, canvas, {
      wind: () => wind,
      moving: () => onScreen && !still.matches,
    })

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(nextLeaf)
      watch.disconnect()
      stopWind()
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
        <div className="autumn-branch">
          <div className="branch-behind" />
          <Image
            src="/images/branch/autumn-bough.webp"
            alt=""
            width={1830}
            height={2250}
            sizes="(min-width: 64rem) 36vw, 1px"
          />
          <canvas />
        </div>
      </div>
    </div>
  )
}
