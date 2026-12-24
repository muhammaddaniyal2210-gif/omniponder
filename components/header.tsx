import Link from 'next/link'
import Stars from '@/components/Stars'

const navItems = [
  { label: 'Night Thoughts', href: '/archive', fit: '' },
  { label: 'About', href: '/about', fit: 'max-[22rem]:hidden' },
  { label: 'Comment', href: '#contact', fit: 'max-[28rem]:hidden' },
]

/**
 * No menu to open on a phone. Comment steps aside there, because the comment
 * box closes every page, and on the very smallest screens About does too; the
 * footer still has it.
 */
export default function Header() {
  return (
    <header className="on-night bg-night text-moon relative">
      <Stars sky="masthead" />
      <div className="relative mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-6 sm:px-10">
        <Link
          href="/"
          aria-label="OmniPonder home"
          className="text-lamp font-serif font-medium tracking-[-0.03em] text-[1.4rem] leading-none sm:text-[1.85rem]"
        >
          OmniPonder
        </Link>

        <nav aria-label="Main" className="-mr-1.5 flex items-center sm:-mr-2 sm:gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-moon-muted hover:text-moon px-1.5 py-3 text-[0.9375rem] whitespace-nowrap transition-colors sm:px-2 ${item.fit}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
