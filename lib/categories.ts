/**
 * The five subjects: the single source of truth for OmniPonder's structure.
 * Homepage, essay index, article pages and the About page all read from here.
 *
 * `slug` is what `topicSlug()` in lib/markdown.ts produces from `name`
 * ("Philosophy of Life" → "philosophy-of-life"), so the index anchors and the subject links
 * on article pages line up without a second mapping.
 */
export type Category = {
  name: string
  slug: string
  description: string
}

export const CATEGORIES: Category[] = [
  {
    name: 'Philosophy of Life',
    slug: 'philosophy-of-life',
    description: 'Being born at all, the time you are given, and what gives a life its meaning.',
  },
  {
    name: 'Self & Free Will',
    slug: 'self-free-will',
    description: 'Who you are, whether you really choose, and what your consciousness might be.',
  },
  {
    name: 'Right & Wrong',
    slug: 'right-wrong',
    description: 'Where morality comes from, and who benefits when you believe in it.',
  },
  {
    name: 'AI & Being Human',
    slug: 'ai-being-human',
    description: 'What stays ours to think, feel and decide once machines can write and talk.',
  },
  {
    name: 'Metaphysics',
    slug: 'metaphysics',
    description: 'Why there is anything at all, what time is, and how much of the world we ever see.',
  },
]

const orderByName = new Map(CATEGORIES.map((category, index) => [category.name, index]))
const descriptionByName = new Map(
  CATEGORIES.map((category) => [category.name, category.description])
)

/** Canonical position of a category, or Infinity for anything outside the set. */
export function categoryOrder(name: string): number {
  return orderByName.get(name) ?? Number.POSITIVE_INFINITY
}

/** The description for a category name, or '' if it is not one of the five. */
export function categoryDescription(name: string): string {
  return descriptionByName.get(name) ?? ''
}
