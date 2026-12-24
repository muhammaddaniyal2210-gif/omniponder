/**
 * Finds the mechanical slips in essays: machine-sounding habits, missing search
 * text, missing sources and links, missing pictures. Run with `npm run check:essays`.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const dir = path.join(process.cwd(), 'content', 'articles')
const categories = readFileSync('lib/categories.ts', 'utf8')
const topics = [...categories.matchAll(/name: '([^']+)'/g)].map((match) => match[1])

const BANNED = [
  'quietly', 'genuinely', 'profound', 'delve', 'tapestry', 'testament', 'vibrant',
  'in conclusion', 'navigate the complexities', "today's fast-paced world",
  'not just', 'not merely',
]

let problems = 0

for (const file of readdirSync(dir).filter((name) => name.endsWith('.md'))) {
  const raw = readFileSync(path.join(dir, file), 'utf8')
  const { data, content } = matter(raw)
  const found = []
  const check = (ok, message) => ok || found.push(message)

  const dashes = (raw.match(/—|\s–\s/g) ?? []).length
  check(dashes === 0, `${dashes} long dash(es)`)
  for (const phrase of BANNED) {
    check(!raw.toLowerCase().includes(phrase), `contains "${phrase}"`)
  }

  check(data.question, 'no question')
  check(topics.includes(data.topic), `topic "${data.topic}" is not one of the five subjects`)
  const excerpt = data.excerpt?.length ?? 0
  check(excerpt >= 140 && excerpt <= 160, `excerpt is ${excerpt} characters (aim for 150 to 158)`)
  const searchTitle = (data.seoTitle ?? data.title ?? '').length
  check(searchTitle <= 60, `search title is ${searchTitle} characters (60 at most)`)

  const marks = (content.match(/==[^=]+==/g) ?? []).length
  check(marks >= 2 && marks <= 3, `${marks} highlight(s) (two or three)`)
  const pulls = [...content.matchAll(/^\[pull\] (.+)$/gm)]
  check(pulls.length === 1, `${pulls.length} pull-out line(s) (one)`)
  for (const [line, text] of pulls) {
    check(content.replace(line, '').replaceAll('==', '').includes(text), 'pull-out is not in the text')
  }

  const questions = (data.faq ?? []).length
  check(questions >= 1 && questions <= 3, `${questions} common question(s) (three at most)`)
  check(!/helpline/i.test(raw), 'mentions a helpline')
  check((data.sources ?? []).length >= 2, 'fewer than two sources')
  const links = [...content.matchAll(/\]\(\/article\/([^)#]+)\)/g)].map((match) => match[1])
  check(links.length >= 1, 'no link to another essay')
  for (const slug of links) {
    check(existsSync(path.join(dir, `${slug}.md`)), `links to an essay that is not there: ${slug}`)
  }

  const images = [...content.matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g)]
  check(images.length >= 1 && images.length <= 2, `${images.length} image(s) (one or two)`)
  for (const [, alt, src] of images) {
    check(alt.length > 20, `${src} needs a real description`)
    check(existsSync(path.join('public', src)), `${src} is missing`)
    if (src.endsWith('.svg')) {
      const phone = src.replace(/\.svg$/, '-phone.svg')
      check(existsSync(path.join('public', phone)), `${phone} is missing`)
    }
  }

  console.log(found.length ? `✗ ${file}\n    ${found.join('\n    ')}` : `✓ ${file}`)
  problems += found.length
}

process.exit(problems ? 1 : 0)
