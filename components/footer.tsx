import Link from 'next/link'
import NewsletterForm from '@/components/NewsletterForm'
import SocialLinks from '@/components/SocialLinks'

const links = [
  { label: 'Essays', href: '/archive' },
  { label: 'About', href: '/about' },
]

export default function Footer() {
  return (
    <footer className="on-night bg-night text-moon">
      <NewsletterForm />

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="border-night-line flex flex-col gap-8 border-t py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="font-serif text-2xl font-medium tracking-[-0.02em]">
              OmniPonder
            </Link>
            <p className="text-moon-muted mt-2 text-[0.9375rem]">
              &copy; {new Date().getFullYear()} Muhammad Daniyal
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <nav aria-label="Footer" className="flex gap-x-7">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-moon-muted hover:text-moon py-2 text-[0.9375rem] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              {/* A feed, not a page: a plain anchor keeps the router out of it. */}
              <a
                href="/feed.xml"
                className="text-moon-muted hover:text-moon py-2 text-[0.9375rem] transition-colors"
              >
                RSS
              </a>
            </nav>
            <SocialLinks label="OmniPonder social accounts" tone="night" />
          </div>
        </div>
      </div>
    </footer>
  )
}
