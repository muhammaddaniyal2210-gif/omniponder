import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import { Inter_Tight, Literata } from 'next/font/google'
import Header from '@/components/header'
import Footer from '@/components/footer'
import JsonLd from '@/components/JsonLd'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'
import { siteConfig, siteUrl } from '@/lib/site'
import './globals.css'

// One serif for everything that is read. Literata was drawn for Google's book
// reader, so it stays comfortable over long essays. Its optical-size axis has to
// be requested by name; with it, large titles get finer, sharper letterforms.
const literata = Literata({
  subsets: ['latin'],
  variable: '--font-literata',
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['opsz'],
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
  alternates: {
    canonical: siteUrl,
    types: {
      'application/rss+xml': [{ url: '/feed.xml', title: `${siteConfig.name} essays` }],
    },
  },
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
    <html lang="en" className={`${literata.variable} ${interTight.variable}`}>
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
        {/*
          Beehiiv referral attribution. afterInteractive keeps it off the
          critical path while still loading on every route.
        */}
        <Script
          src="https://subscribe-forms.beehiiv.com/attribution.js"
          strategy="afterInteractive"
        />
        <Footer />
      </body>
    </html>
  )
}
