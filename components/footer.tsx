import Link from 'next/link'
import Contact from '@/components/Contact'
import SocialLinks from '@/components/SocialLinks'
import Stars from '@/components/Stars'
import WhenSeen from '@/components/WhenSeen'

const links = [
  { label: 'Night Thoughts', href: '/archive' },
  { label: 'About', href: '/about' },
]

export default function Footer() {
  return (
    <footer className="on-night bg-night text-moon relative overflow-hidden">
      <Stars sky="footer" />
      <Contact />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <div className="border-night-line flex flex-col gap-8 border-t py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="text-lamp font-serif text-2xl font-medium tracking-[-0.02em]">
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
            </nav>
            <WhenSeen className="social-lights">
              <SocialLinks label="OmniPonder social accounts" tone="night" />
            </WhenSeen>
          </div>
        </div>
      </div>
    </footer>
  )
}
