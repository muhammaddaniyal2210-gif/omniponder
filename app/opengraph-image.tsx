import { renderCard } from '@/lib/og'

export const alt =
  'OmniPonder: essays for the questions that keep you awake. A dark apartment building at night with one window lit.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return renderCard({
    text: 'Essays for the questions that keep you awake',
    detail: 'A philosophy journal about being alive',
  })
}
