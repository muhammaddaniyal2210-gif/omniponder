import type { ReactNode } from 'react'
import Link from 'next/link'

type LitLinkProps = {
  href: string
  children: ReactNode
  /** Where the link leads, for readers who hear the page and do not see it. */
  destination: string
  className?: string
}

/** The site's one button: a piece of night wall with a single window lit. */
export default function LitLink({ href, children, destination, className = '' }: LitLinkProps) {
  return (
    <Link
      href={href}
      className={`lit-link bg-night text-moon hover:bg-ink inline-flex items-center gap-4 px-6 py-3.5 font-serif text-lg font-medium tracking-[-0.01em] transition-colors ${className}`}
    >
      <span aria-hidden="true" className="lit-link-window bg-lamp h-[1.05rem] w-3 shrink-0" />
      <span>
        {children}
        <span className="sr-only">: {destination}</span>
      </span>
    </Link>
  )
}
