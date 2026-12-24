'use client'

import { useSyncExternalStore } from 'react'

const SYNODIC_MONTH = 29.530588853
const HOUR = 3_600_000
/** A new moon to count from: 6 January 2000, 18:14 UTC. */
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14)

const never = () => () => {}
const thisHour = () => Math.floor(Date.now() / HOUR)
const onTheServer = () => null

/** The lit part of the disc, as seen from the northern half of the world. */
function litShape(phase: number, r: number) {
  const c = r
  const waxing = phase < 0.5
  const age = waxing ? phase : 1 - phase
  const bulge = Math.abs(Math.cos(2 * Math.PI * age)) * r
  const gibbous = age > 0.25
  const outer = waxing ? 1 : 0
  const inner = waxing === gibbous ? 1 : 0
  return `M${c} 0A${r} ${r} 0 0 ${outer} ${c} ${2 * r}A${bulge.toFixed(2)} ${r} 0 0 ${inner} ${c} 0Z`
}

/**
 * Tonight's moon, in the phase it really has. The page is built once and read
 * on any night, so the moon is drawn in the reader's browser.
 */
export default function Moon({ className = '' }: { className?: string }) {
  const hour = useSyncExternalStore(never, thisHour, onTheServer)
  if (hour === null) return null

  const months = (hour * HOUR - NEW_MOON) / 86_400_000 / SYNODIC_MONTH
  const phase = months - Math.floor(months)

  return (
    <div aria-hidden="true" className={`moon-rises pointer-events-none absolute ${className}`}>
      <div className="moon-glow absolute -inset-[80%]" />
      <svg viewBox="0 0 40 40" className="relative block w-full">
        <circle cx="20" cy="20" r="20" className="fill-night-pane" opacity="0.7" />
        <clipPath id="moon-lit">
          <path d={litShape(phase, 20)} />
        </clipPath>
        <g clipPath="url(#moon-lit)">
          <circle cx="20" cy="20" r="20" className="fill-moon" />
          {/* The dark seas, very faint. */}
          <g className="fill-moon-muted" opacity="0.42">
            <ellipse cx="14" cy="12.5" rx="6.2" ry="5" />
            <ellipse cx="24.5" cy="13" rx="4.4" ry="3.6" />
            <ellipse cx="28.5" cy="19.5" rx="3.6" ry="4.4" />
            <ellipse cx="11.5" cy="22" rx="4.6" ry="6" />
            <ellipse cx="19" cy="29.5" rx="4" ry="2.8" />
          </g>
        </g>
      </svg>
    </div>
  )
}
