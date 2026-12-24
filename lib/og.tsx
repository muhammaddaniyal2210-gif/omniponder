import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { siteConfig } from '@/lib/site'

/**
 * The link preview for every page: the night building from the homepage with
 * one light on. Previews are how most readers first meet an essay, so they
 * carry the question and the picture, and nothing else.
 */
export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

// Satori cannot read woff2, so the cards use static font files committed to the repo.
const [display, sans] = await Promise.all([
  readFile(join(process.cwd(), 'assets/Literata-Medium.woff')),
  readFile(join(process.cwd(), 'assets/InterTight-Medium.ttf')),
])

// Kept in step with the tokens in app/globals.css.
const NIGHT = '#18213b'
const NIGHT_DEEP = '#0f162b'
const PANE = '#25304f'
const MOON = '#e8ecf7'
const MOON_MUTED = '#aab4d0'
const LAMP = '#f6c667'

const COLUMNS = 4
const ROWS = 5
const LIT_PANE = 9

type Card = {
  /** The large text. */
  text: string
  /** A small line under it. */
  detail?: string
}

function textSize(length: number) {
  if (length <= 40) return 78
  if (length <= 62) return 66
  return 56
}

export function renderCard({ text, detail }: Card) {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', background: NIGHT }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 780,
          padding: '64px 40px 60px 72px',
        }}
      >
        <div style={{ display: 'flex', fontFamily: 'Literata', fontSize: 38, color: MOON }}>
          {siteConfig.name}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Literata',
              fontSize: textSize(text.length),
              lineHeight: 1.06,
              letterSpacing: -2.5,
              color: MOON,
            }}
          >
            {text}
          </div>
          {detail && (
            <div
              style={{
                display: 'flex',
                marginTop: 28,
                fontFamily: 'InterTight',
                fontSize: 27,
                color: MOON_MUTED,
              }}
            >
              {detail}
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignContent: 'flex-start',
          width: 372,
          height: 566,
          marginTop: 64,
          padding: '34px 22px 0 34px',
          background: NIGHT_DEEP,
        }}
      >
        {Array.from({ length: COLUMNS * ROWS }, (_, pane) => (
          <div
            key={pane}
            style={{
              display: 'flex',
              width: 62,
              height: 84,
              marginRight: 16,
              marginBottom: 30,
              paddingTop: 16,
              background: pane === LIT_PANE ? LAMP : PANE,
            }}
          >
            <div style={{ display: 'flex', width: 62, height: 2, background: NIGHT_DEEP }} />
          </div>
        ))}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: 'Literata', data: display, style: 'normal', weight: 500 },
        { name: 'InterTight', data: sans, style: 'normal', weight: 500 },
      ],
    }
  )
}
