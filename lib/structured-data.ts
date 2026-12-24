import type { Article, ArticleMeta } from '@/lib/markdown'
import { absoluteUrl, contact, siteConfig, siteUrl } from '@/lib/site'

/**
 * schema.org payloads. Search engines read these to build rich results —
 * the article byline, publish date, and publication name shown beside a link.
 * Every value here must match what the page visibly says; contradicting the
 * rendered content is a manual-action risk, not a clever optimisation.
 */

const publisher = {
  '@type': 'Organization',
  '@id': `${siteUrl}#organization`,
  name: siteConfig.name,
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: absoluteUrl('/icon-512.png'),
    width: 512,
    height: 512,
  },
} as const

const author = {
  '@type': 'Person',
  '@id': `${siteUrl}/about#author`,
  name: siteConfig.author,
  jobTitle: 'Founder and editor',
  description: 'Thinker, researcher and writer drawn to deep philosophy.',
  knowsAbout: ['Philosophy', 'Metaphysics', 'Ethics', 'Personal identity', 'Free will'],
  url: absoluteUrl('/about'),
  sameAs: [contact.linkedin, contact.substack],
} as const

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}#organization`,
    name: siteConfig.name,
    url: siteUrl,
    logo: publisher.logo,
    description: siteConfig.description,
    founder: author,
    knowsAbout: ['Philosophy', 'Ethics', 'Free will', 'Consciousness', 'Meaning of life'],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}#website`,
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    inLanguage: 'en',
    publisher: { '@id': `${siteUrl}#organization` },
  }
}

export function articleSchema(article: Article) {
  const url = absoluteUrl(`/article/${article.slug}`)

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    // The plain question, which the page prints under the title.
    ...(article.question !== article.title && { alternativeHeadline: article.question }),
    description: article.excerpt,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    // The essay's own picture first, then the share card Next generates for it.
    image: [
      ...(article.image ? [absoluteUrl(article.image)] : []),
      absoluteUrl(`/article/${article.slug}/opengraph-image`),
    ],
    datePublished: article.date,
    dateModified: article.updated,
    author,
    publisher,
    articleSection: article.topic,
    keywords: article.tags.join(', '),
    wordCount: article.wordCount,
    inLanguage: 'en',
    isAccessibleForFree: true,
    ...(article.sources.length > 0 && {
      citation: article.sources.map(({ text, url: link }) => ({
        '@type': 'CreativeWork',
        name: text,
        ...(link && { url: link }),
      })),
    }),
  }
}

export function breadcrumbSchema(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Essays', item: absoluteUrl('/archive') },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: absoluteUrl(`/article/${article.slug}`),
      },
    ],
  }
}

/** The essay index: tells search engines and AI assistants which question each URL answers. */
export function essayIndexSchema(essays: ArticleMeta[], description: string) {
  const url = absoluteUrl('/archive')
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url,
    url,
    name: `${siteConfig.name} essays`,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${siteUrl}#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: essays.map((essay, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: essay.question,
        url: absoluteUrl(`/article/${essay.slug}`),
      })),
    },
  }
}

export function aboutSchema(description: string) {
  const url = absoluteUrl('/about')
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': url,
    url,
    name: `About ${siteConfig.name}`,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${siteUrl}#website` },
    about: { '@id': `${siteUrl}#organization` },
    mainEntity: { ...author, image: absoluteUrl('/images/author-profile.jpg') },
  }
}

/**
 * FAQPage markup. Google requires the questions and answers to be visibly
 * present on the page; this is emitted only when the article actually renders
 * an FAQ section, never as schema-only decoration.
 */
export function faqSchema(article: Article) {
  if (article.faq.length === 0) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faq.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  }
}
