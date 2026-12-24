'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Marks its box with `data-seen` the first time the whole of it is on screen, so
 * the stylesheet can play something once. Without scripts nothing is held back.
 */
export default function WhenSeen({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = ref.current
    if (!box) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        box.dataset.seen = ''
        observer.disconnect()
      },
      { threshold: 0.95 }
    )
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
