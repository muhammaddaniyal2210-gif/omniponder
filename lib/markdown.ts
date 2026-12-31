import fs from 'fs/promises'
import { existsSync } from 'node:fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkHtml from 'remark-html'
import remarkSmartypants from 'remark-smartypants'
import sharp from 'sharp'
import { categoryOrder } from '@/lib/categories'

const articlesDirectory = path.join(process.cwd(), 'content', 'articles')
const publicDir = path.join(process.cwd(), 'public')

/** Frontmatter plus everything we can derive without parsing the body. */
export type FaqEntry = {
  question: string
  answer: string
}

/** Where a quotation, study or fact comes from. Books may have no link. */
export type Source = {
  text: string
  url: string
}

export type ArticleMeta = {
  slug: string
  title: string
  seoTitle: string
  /**
   * The question the essay answers, in the reader's words. This is how essays
   * are listed across the site. Falls back to the title, so an essay whose
   * title already is the question needs nothing extra.
   */
  question: string
  date: string
  /** Last substantive revision. Falls back to `date`. */
  updated: string
  excerpt: string
  topic: string
  tags: string[]
  faq: FaqEntry[]
  sources: Source[]
  wordCount: number
  readingTime: number
  /** Representative 16:9 image for homepage/cards (site-relative path). '' = none. */
  image: string
  /** Alt text for `image`. Falls back to the title when empty. */
  imageAlt: string
  /** Where the wide share crop sits on `image`: 0 is the top, 100 the bottom. */
  imageFocus: number
  /** Pixel size of `image`, read from the file. 0 when there is no image. */
  imageWidth: number
  imageHeight: number
  /** Manual homepage-feature opt-in. At most one article is used as the lead. */
  featured: boolean
}

export type Article = ArticleMeta & {
  contentHtml: string
}

type Frontmatter = Partial<
  Record<
    | 'title'
    | 'seoTitle'
    | 'question'
    | 'date'
    | 'updated'
    | 'excerpt'
    | 'topic'
    | 'tags'
    | 'faq'
    | 'sources'
    | 'image'
    | 'imageAlt'
    | 'imageFocus'
    | 'featured',
    unknown
  >
>

const WORDS_PER_MINUTE = 220

/** Pull-out lines repeat the text, so they do not count toward its length. */
function countWords(body: string) {
  return body
    .replace(/^\[pull\].*$/gm, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
}

function estimateReadingTime(words: number) {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

/** Curly quotes and apostrophes for frontmatter text, matching the essay body. */
function curl(text: string) {
  return text
    .replace(/(^|[\s(\[\u2014])"/g, '$1\u201c')
    .replace(/"/g, '\u201d')
    .replace(/(^|[\s(\[\u2014\u201c])'/g, '$1\u2018')
    .replace(/'/g, '\u2019')
}

function asString(value: unknown, fallback = '') {
  if (typeof value === 'string') return value
  // gray-matter turns unquoted YAML dates into Date objects.
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return fallback
}

function asTags(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.filter((tag): tag is string => typeof tag === 'string' && tag.trim() !== '')
}

/**
 * FAQ pairs from frontmatter. Rendered on the page *and* emitted as FAQPage
 * structured data — the schema is only legitimate when the questions are
 * visible to readers too, so the two must come from this one source.
 */
function asFaq(value: unknown): FaqEntry[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((entry) => {
    if (typeof entry !== 'object' || entry === null) return []
    const { question, answer } = entry as Record<string, unknown>
    if (typeof question !== 'string' || typeof answer !== 'string') return []
    if (question.trim() === '' || answer.trim() === '') return []
    return [{ question: curl(question.trim()), answer: curl(answer.trim()) }]
  })
}

/** Listed at the foot of the essay and sent to search engines as citations. */
function asSources(value: unknown): Source[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((entry) => {
    if (typeof entry !== 'object' || entry === null) return []
    const { text, url } = entry as Record<string, unknown>
    if (typeof text !== 'string' || text.trim() === '') return []
    return [{ text: curl(text.trim()), url: asString(url) }]
  })
}

type Dimensions = { width: number; height: number }

const dimensionCache = new Map<string, Promise<Dimensions | null>>()

/** Pixel size of a file in public/, or null when it is missing or unreadable. */
function imageDimensions(src: string): Promise<Dimensions | null> {
  const cached = dimensionCache.get(src)
  if (cached) return cached

  const reading = (async () => {
    const file = path.join(publicDir, decodeURIComponent(src))
    if (!src.startsWith('/') || !existsSync(file)) return null
    const { width, height } = await sharp(file).metadata()
    return width && height ? { width, height } : null
  })().catch(() => null)

  dimensionCache.set(src, reading)
  return reading
}

async function toMeta(slug: string, data: Frontmatter, body: string): Promise<ArticleMeta> {
  const tags = asTags(data.tags)
  const wordCount = countWords(body)
  const title = curl(asString(data.title, slug))
  const date = asString(data.date)
  const image = asString(data.image)
  const dimensions = image ? await imageDimensions(image) : null

  return {
    slug,
    title,
    // Optional: a shorter, keyword-first <title>/SERP headline. Empty = use title.
    seoTitle: curl(asString(data.seoTitle)),
    question: curl(asString(data.question, title)),
    date,
    updated: asString(data.updated, date),
    excerpt: curl(asString(data.excerpt)),
    // `topic` is one of the five subjects in lib/categories and drives the
    // grouping on the essay index.
    topic: asString(data.topic, tags[0] ?? 'General'),
    tags,
    faq: asFaq(data.faq),
    sources: asSources(data.sources),
    wordCount,
    readingTime: estimateReadingTime(wordCount),
    image: dimensions ? image : '',
    imageAlt: asString(data.imageAlt),
    imageFocus: typeof data.imageFocus === 'number' ? data.imageFocus : 50,
    imageWidth: dimensions?.width ?? 0,
    imageHeight: dimensions?.height ?? 0,
    featured: data.featured === true,
  }
}

/** Newest first; entries without a valid date sort last. */
function byDateDesc(a: ArticleMeta, b: ArticleMeta) {
  const at = Date.parse(a.date)
  const bt = Date.parse(b.date)
  if (Number.isNaN(at) && Number.isNaN(bt)) return a.slug.localeCompare(b.slug)
  if (Number.isNaN(at)) return 1
  if (Number.isNaN(bt)) return -1
  // Two pieces sharing a date would otherwise fall back to directory order,
  // making the lead essay depend on the filesystem. Break the tie on slug so
  // the homepage is deterministic across machines and builds.
  if (at === bt) return a.slug.localeCompare(b.slug)
  return bt - at
}

/** Photographs are tinted to sit on the paper. Paintings keep their own colours. */
export function imageClass(src: string) {
  return src.startsWith('/images/art/') ? 'artwork' : 'plate'
}

// Must match widths Next is willing to generate (its default deviceSizes).
const PHOTO_WIDTHS = [640, 828, 1200]

function optimizedUrl(src: string, width: number) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`
}

/**
 * Markdown images arrive as a bare <img>: no size, no lazy loading, and the
 * full original file on every phone. This gives each one its real dimensions
 * (so the text never jumps as pictures load) and hands photographs to Next's
 * optimizer. Diagrams are SVG and need no resizing.
 *
 * Markdown images also get no build-time existence check, so a missing file is
 * replaced by a reserved frame rather than a broken icon, and reported once.
 */
async function prepareImages(html: string, slug: string) {
  const pattern = /<img src="(\/[^"]+)"(?: alt="([^"]*)")?[^>]*>/g
  const missing: string[] = []
  const parts: string[] = []
  let cursor = 0

  for (const match of html.matchAll(pattern)) {
    const [tag, src, alt = ''] = match
    const dimensions = await imageDimensions(src)
    parts.push(html.slice(cursor, match.index))
    cursor = match.index + tag.length

    if (!dimensions) {
      missing.push(src)
      parts.push(
        `<span class="figure-pending" role="img" aria-label="${alt || 'Image'} (image pending)">` +
          `<span class="figure-pending-label">Image to follow</span>` +
          `</span>`
      )
      continue
    }

    const { width, height } = dimensions
    // The stylesheet uses the shape to keep every picture within one screen.
    const tall = height > width ? ' data-portrait' : ''
    const shape = `${tall} style="--shape:${(width / height).toFixed(3)}"`
    const size = `width="${width}" height="${height}" loading="lazy" decoding="async"${shape}`

    if (/\.svg$/i.test(src)) {
      // Labels sized for a desktop are unreadable at phone width, so a diagram
      // can ship a second, stacked drawing next to it: name-phone.svg.
      const phoneSrc = src.replace(/\.svg$/i, '-phone.svg')
      const phone = await imageDimensions(phoneSrc)
      const img = `<img src="${src}" alt="${alt}" ${size}>`
      parts.push(
        phone
          ? `<picture><source media="(max-width: 47.99rem)" srcset="${phoneSrc}" ` +
              `width="${phone.width}" height="${phone.height}">${img}</picture>`
          : img
      )
      continue
    }

    const srcset = PHOTO_WIDTHS.map((w) => `${optimizedUrl(src, w)} ${w}w`).join(', ')
    parts.push(
      `<img class="${imageClass(src)}" src="${optimizedUrl(src, 1200)}" srcset="${srcset}" ` +
        // The widths the stylesheet gives them, so that no larger file is fetched.
        `sizes="${tall ? '(min-width: 32rem) 28rem' : '(min-width: 45rem) 42rem'}, 100vw" ` +
        `alt="${alt}" ${size}>`
    )
  }

  parts.push(html.slice(cursor))

  if (missing.length > 0) {
    console.warn(
      `[omniponder] ${slug}: ${missing.length} image(s) not in public/, ` +
        `reserved frame rendered instead: ${missing.join(', ')}`
    )
  }

  return parts.join('')
}

/**
 * Two marks of our own, used sparingly (see docs/editorial-guide.md):
 *
 *   ==a line==    a marker-pen highlight. Two or three per essay.
 *   [pull] line   a large pull-out, on a line of its own. One per essay.
 *
 * A pull-out repeats a sentence already in the text, so screen readers skip it.
 */
function addEmphasis(html: string) {
  return html
    .replace(
      /<p>\[pull\]\s*([\s\S]*?)<\/p>/g,
      '<aside class="pull-out" aria-hidden="true">$1</aside>'
    )
    .replace(/==(?=\S)([^=]+?)==/g, '<mark>$1</mark>')
}

async function markdownToHtml(markdown: string, slug: string) {
  const file = await remark()
    .use(remarkGfm)
    .use(remarkSmartypants, { dashes: false })
    .use(remarkHtml, { sanitize: false })
    .process(markdown)
  return prepareImages(addEmphasis(String(file)), slug)
}

export async function getArticleSlugs(): Promise<string[]> {
  let entries: string[]
  try {
    entries = await fs.readdir(articlesDirectory)
  } catch {
    // No content directory yet — treat as an empty publication rather than crashing the build.
    return []
  }
  return entries.filter((name) => name.endsWith('.md')).map((name) => name.replace(/\.md$/, ''))
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  // Guard against path traversal via the dynamic route segment.
  if (!/^[a-zA-Z0-9-_]+$/.test(slug)) return null

  let raw: string
  try {
    raw = await fs.readFile(path.join(articlesDirectory, `${slug}.md`), 'utf8')
  } catch {
    return null
  }

  const { data, content } = matter(raw)
  return {
    ...(await toMeta(slug, data as Frontmatter, content)),
    contentHtml: await markdownToHtml(content, slug),
  }
}

/** Metadata for every article, newest first. Skips the HTML conversion. */
export async function getAllArticles(): Promise<ArticleMeta[]> {
  const slugs = await getArticleSlugs()
  const articles = await Promise.all(
    slugs.map(async (slug) => {
      const raw = await fs.readFile(path.join(articlesDirectory, `${slug}.md`), 'utf8')
      const { data, content } = matter(raw)
      return toMeta(slug, data as Frontmatter, content)
    })
  )
  return articles.sort(byDateDesc)
}

/**
 * The single homepage lead. An article may opt in with `featured: true` in its
 * frontmatter; if several do, the newest wins, so exactly one is ever returned.
 * With no opt-in, the newest article leads. `articles` is expected newest-first.
 */
export function pickHomeFeature(articles: ArticleMeta[]): ArticleMeta | null {
  return articles.find((article) => article.featured) ?? articles[0] ?? null
}

/**
 * Which window drawing belongs to an essay (see components/NightWindows). Counted
 * from the oldest essay, so it never changes as new ones are published, and the
 * window a reader clicks on the homepage is the one that greets them inside.
 */
export function windowScene(slug: string, newestFirst: ArticleMeta[]) {
  const index = newestFirst.findIndex((article) => article.slug === slug)
  return index === -1 ? 0 : newestFirst.length - 1 - index
}

export function formatDate(date: string) {
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return date
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export type TopicGroup = {
  topic: string
  slug: string
  articles: ArticleMeta[]
}

/** Turns a topic label into a stable anchor id ("Human Nature" → "human-nature"). */
export function topicSlug(topic: string) {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * Groups articles by subject (the `topic` field) for the essay index. Groups
 * follow the order in lib/categories; any topic outside the five sorts after
 * them by volume, then alphabetically. Each group stays newest first, and a
 * subject with no essays yet produces no group.
 */
export function groupByTopic(articles: ArticleMeta[]): TopicGroup[] {
  const groups = new Map<string, ArticleMeta[]>()

  for (const article of articles) {
    const existing = groups.get(article.topic)
    if (existing) existing.push(article)
    else groups.set(article.topic, [article])
  }

  return [...groups.entries()]
    .map(([topic, items]) => ({ topic, slug: topicSlug(topic), articles: items }))
    .sort(
      (a, b) =>
        categoryOrder(a.topic) - categoryOrder(b.topic) ||
        b.articles.length - a.articles.length ||
        a.topic.localeCompare(b.topic)
    )
}

/**
 * Essays related to `current`, ranked by: shared primary category first, then
 * number of shared tags, then recency. Used by the article page's "Related
 * Essays" rail. Purely derived from existing metadata — no manual curation.
 */
export function getRelatedArticles(
  current: ArticleMeta,
  all: ArticleMeta[],
  limit = 3
): ArticleMeta[] {
  const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()))

  return all
    .filter((article) => article.slug !== current.slug)
    .map((article) => ({
      article,
      sameCategory: article.topic === current.topic ? 1 : 0,
      sharedTags: article.tags.filter((tag) => currentTags.has(tag.toLowerCase())).length,
      time: Date.parse(article.date) || 0,
    }))
    .sort(
      (a, b) =>
        b.sameCategory - a.sameCategory ||
        b.sharedTags - a.sharedTags ||
        b.time - a.time ||
        a.article.slug.localeCompare(b.article.slug)
    )
    .slice(0, limit)
    .map((entry) => entry.article)
}
