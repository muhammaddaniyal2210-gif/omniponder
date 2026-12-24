/**
 * Canonical origin for the site. Absolute URLs are required by Open Graph —
 * crawlers do not resolve relative paths.
 *
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment (e.g. https://omniponder.com).
 * Vercel exposes VERCEL_PROJECT_PRODUCTION_URL automatically on preview builds.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, '')

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercel) return `https://${vercel}`

  return 'http://localhost:3000'
}

export const siteUrl = resolveSiteUrl()

export const siteConfig = {
  name: 'OmniPonder',
  author: 'Muhammad Daniyal',
  title: "OmniPonder | Philosophy Essays on Life's Deepest Questions",
  /** One plain sentence saying what this is. Reused wherever the site describes itself. */
  description:
    'Philosophy essays on the questions that keep you awake: why you exist at all, whether you choose who you become, and what makes an act wrong.',
  url: siteUrl,
} as const

/**
 * How readers reach the author, at the foot of every page.
 *
 * `commentsKey` is a Web3Forms access key. It stands in for the inbox and is made
 * to be public. Never put the email address itself here: this repository is
 * public too. Until there is a key, the section shows the LinkedIn link instead.
 * `whatsapp` is an invite link; its line appears once it is filled in.
 * `substack` is where readers subscribe by email.
 */
export const contact: {
  commentsKey: string
  linkedin: string
  substack: string
  whatsapp: string
} = {
  commentsKey: '',
  linkedin: 'https://www.linkedin.com/in/muhammad-daniyal-3139a23b2/',
  substack: 'https://omniponder.substack.com',
  whatsapp: '',
}

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path: string) {
  return new URL(path, `${siteUrl}/`).toString()
}

/**
 * A page's own address, and the feed. Reading apps and Google's Follow button
 * look for the feed on whatever page the reader is on. A page that sets
 * `alternates` replaces the layout's, so each one has to name both.
 */
export function pageAlternates(url: string) {
  return {
    canonical: url,
    types: {
      'application/rss+xml': [
        { url: absoluteUrl('/feed.xml'), title: `${siteConfig.name} essays` },
      ],
    },
  }
}
