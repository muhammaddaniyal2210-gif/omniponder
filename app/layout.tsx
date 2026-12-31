import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Cormorant, EB_Garamond, Inter_Tight } from 'next/font/google'
import localFont from 'next/font/local'
import Header from '@/components/header'
import Footer from '@/components/footer'
import JsonLd from '@/components/JsonLd'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'
import { pageAlternates, siteConfig, siteUrl } from '@/lib/site'
import './globals.css'

// The letter essays are read in: a Garamond, cut for long pages of text. Upright only;
// words in italics take the face of the titles.
const garamond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-garamond',
  display: 'swap',
})

// Every title, in italics from end to end.
const cormorant = Cormorant({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  style: 'italic',
})

// The upright of the same family, for the site's name and nothing else, so the file
// holds the letters of "OmniPonder" and weighs about two kilobytes.
const nameFace = localFont({
  src: '../assets/OmniPonder-name.woff2',
  variable: '--font-name-face',
  weight: '600',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

export const metadata: Metadata = {
  // Resolves every relative metadata URL (including generated OG images)
  // against the real origin.
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author }],
  alternates: pageAlternates(siteUrl),
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteUrl,
    siteName: siteConfig.name,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    // Lets Google show the full-width picture, which Discover requires.
    'max-image-preview': 'large',
  },
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
    statusBarStyle: 'default',
  },
}

// themeColor lives on the viewport export in Next 16, not in metadata.
// Night, so mobile browser chrome continues the masthead.
export const viewport: Viewport = {
  themeColor: '#18213b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${garamond.variable} ${cormorant.variable} ${nameFace.variable} ${interTight.variable}`}
    >
      <body className="bg-paper text-ink-soft flex min-h-screen flex-col antialiased">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a
          href="#content"
          className="bg-lamp text-ink sr-only z-50 px-4 py-2 text-sm font-medium focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        {/* Overlaps the masthead by a pixel: on fractional screen densities the
            paper behind would otherwise show as a hairline across the night. */}
        <main id="content" className="-mt-px flex-1">
          {children}
        </main>
        <Analytics />
        <Footer />
      </body>
    </html>
  )
}
