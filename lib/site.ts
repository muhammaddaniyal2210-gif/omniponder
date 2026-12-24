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
 * How readers reach the author, shown at the foot of every page. Fill in
 * `whatsapp` with the invite link (https://…) and its link appears by itself.
 */
export const contact: { email: string; whatsapp: string } = {
  email: 'muhammaddaniyal2210@gmail.com',
  whatsapp: '',
}

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path: string) {
  return new URL(path, `${siteUrl}/`).toString()
}
