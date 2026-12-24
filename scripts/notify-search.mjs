/**
 * Tells Bing, and the other search engines that share IndexNow, which pages have
 * changed. Run it after a new essay is live: `npm run notify:search`. Add
 * `-- --retired` to report the essays that were taken down as well.
 *
 * Google does not take part. For Google, use "Request indexing" in Search Console.
 */
import { readdirSync } from 'node:fs'

const origin = 'https://omniponder.com'
// Public by design: the matching file in public/ proves the site sent it.
const key = 'a6a9e80e03b7a68e6c5eb31f0177eac4'

const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])

if (process.argv.includes('--retired')) {
  for (const file of readdirSync('content/retired')) {
    if (file.endsWith('.md') && file !== 'README.md') {
      urlList.push(`${origin}/article/${file.replace(/\.md$/, '')}`)
    }
  }
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(origin).host,
    key,
    keyLocation: `${origin}/${key}.txt`,
    urlList,
  }),
})

console.log(`${response.status} ${response.statusText}: ${urlList.length} addresses sent`)
process.exit(response.ok ? 0 : 1)
