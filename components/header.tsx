import Link from 'next/link'

const navItems = [
  { label: 'Essays', href: '/archive' },
  { label: 'About', href: '/about' },
  { label: 'Subscribe', href: '#subscribe' },
]

/**
 * Three links fit on a phone, so there is no menu to open. On the very smallest
 * screens About steps aside; the footer still has it.
 */
export default function Header() {
  return (
    <header className="on-night bg-night text-moon">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-6 sm:px-10">
        <Link
          href="/"
          aria-label="OmniPonder home"
          className="font-serif font-medium tracking-[-0.03em] text-[1.4rem] leading-none sm:text-[1.85rem]"
        >
          OmniPonder
        </Link>

        <nav aria-label="Main" className="-mr-1.5 flex items-center sm:-mr-2 sm:gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-moon-muted hover:text-moon px-1.5 py-3 text-[0.9375rem] transition-colors sm:px-2 ${
                item.href === '/about' ? 'max-[22rem]:hidden' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
