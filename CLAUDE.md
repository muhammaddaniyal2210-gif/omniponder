@AGENTS.md

# OmniPonder

A philosophy journal. Each essay takes one deep question about being alive and
works toward an answer. These rules are binding; prefer them over generic
Next.js/Tailwind defaults.

## What belongs here

Philosophy only. An essay starts from a question somebody has lain awake with:
*What if you had never been born? Is morality real, or a tool of the powerful?*
Definition pieces ("What is existentialism?") do not belong, and neither do
politics, economics, history or science for their own sake. Science is welcome
as evidence for an answer.

Five subjects, defined once in `lib/categories.ts`: **Philosophy of Life**,
**Self & Free Will**, **Right & Wrong**, **AI & Being Human**, **Metaphysics**.
How to choose and write an essay is in `docs/editorial-guide.md`.

Essays from the site's earlier, wider life are in `content/retired/`. They are
not built and their addresses return a 404. Its README says how to restore one.

## Voice

Every essay is written as if by a solitary thinker with fifty years in
metaphysics, old histories and philosophy, who writes from the soul. **Nothing may read as machine-written,
and the long dash is banned everywhere a reader can see it.** The full voice is in
`docs/editorial-guide.md`; read it before writing a word, and run
`npm run check:essays` afterwards. Check every quotation against its source: a
misquoted William James was once live on this site.

## Design

**The idea: a building at night.** The homepage is a dark apartment block where
every lit window is one essay. An essay keeps its window for good, and the same
drawing greets the reader at the top of the essay. This is the one bold thing on
the site. Everything around it stays quiet.

- **Night** frames every page: masthead, titles, footer.
- **Paper** carries the reading: a plain warm tan. It takes its colour from old
  books and stops there. Do not add textures, page edges, drop capitals or ornaments;
  the owner saw that version and rejected it.
- **Lamp** yellow means a light that is on. On night it marks lit windows, links, the
  OmniPonder name and the five subject names; the owner asked for the last two. It cannot
  be read on paper, so there it appears only as the marker-pen highlight, or as a subject's
  name on a piece of night (the signs in the essay list, the strip on the homepage).
- **Rust** is the accent on paper: pull-outs, quotation bars, link hovers.

Use the tokens in `app/globals.css`, never raw Tailwind colours.

| Role | Token | Hex |
| --- | --- | --- |
| Night ground / building / unlit window | `night` `night-deep` `night-pane` | `#18213b` `#0f162b` `#25304f` |
| Text on night / secondary | `moon` `moon-muted` | `#e8ecf7` `#aab4d0` |
| Light that is on / dimmed | `lamp` `lamp-low` | `#f6c667` `#c08f3e` |
| Reading ground / recessed | `paper` `paper-deep` | `#eee0c7` `#e4d2b1` |
| Headlines / prose | `ink` `ink-soft` | `#231a12` `#372b20` |
| Secondary / captions | `ink-muted` `ink-faint` | `#624f3a` `#69553f` |
| Accent on paper | `rust` | `#8f3d1f` |
| Hairlines | `rule` `rule-strong` | `#d8c5a2` `#b0966c` |

Every text colour clears WCAG AA (4.5:1) on its ground. Check the ratio before
adding one.

**Type.** The owner chose it on 31 December 2026, asking for something beautiful, old,
italic, deep and good to read; he found plain title faces "weird".
- `font-title`: every title, whole, in Cormorant italic. Headings under 2.2rem add
  `font-semibold`. Never put one word of a title in another style.
- `font-serif`: EB Garamond, upright, for everything that is read and for a question under
  a title. Long text is never italic. Its own italic is not loaded, because its h reads
  as a b; words in italics inside an essay take Cormorant.
- `font-name`: "OmniPonder" only, in Cormorant upright. The file holds those letters alone.
- `font-sans`: Inter Tight for navigation, dates and captions.

Both book faces have small letters, so sizes are about a fifth larger than usual.
Sentence case everywhere: no all-caps labels, no wide tracking, no labels stacked above
headings.

**Links that invite.** The way into an essay is `components/LitLink.tsx`: a piece
of night wall with one window lit, saying "Come in, the light is on". The list of
essays is called "Aporia" in the menu and footer: the Greek word for the moment when a
question leaves no way through. The owner chose it on 31 December 2026 in place of "Night
Thoughts", his own earlier choice after turning down "Essays", "Night questions" and a
dozen others. He also found "Read the essay" and "More questions" too casual.
Suggest new wording for menus, buttons and headings, and wait for his yes.

**The footer asks for one thing:** "Subscribe on Substack", the only filled lamp button
on the site. The owner put it above LinkedIn, which stays as a small link in the text so
that "Comment" in the menu still leads to a way of writing to him.

**Layout.** Everything hangs from one left edge, the same as the masthead. The
text column is `42rem`; diagrams and pull-outs may use the space to its right.
Paintings and photographs all share one frame: the width of the text column (tall ones
`28rem`), never taller than the screen, with soft corners (`--radius-picture`). The owner
asked for this. In the homepage list every question has its painting beside it, cut to 16:10
where `imageFocus` says, with the poetic title upright under the italic question. Everything
else keeps sharp corners. No shadows.

**The sky.** Every night ground has stars (`components/Stars.tsx`), placed by hand
so that none sits behind a word; move them if the words move. The moon over the
building (`components/Moon.tsx`) is in the phase it really has that night.

**Motion.** One old flame per page, and each plays once. On the homepage a gas
lamp (`components/StreetLamp.tsx`) sputters, catches, and the windows answer it,
all in about three seconds; it stands at the right-hand corner of the building,
away from the words, because the owner disliked it in the middle. On an essay a
candle (`components/ReadingCandle.tsx`) stands on the edge of the page, out until
the reader first scrolls to it. The LinkedIn and Substack icons light when the
reader reaches the foot of a page. One star falls, once, a few seconds after the
homepage opens. A few stars waver, slowly and faintly.
On wide screens an autumn branch reaches in from the top corner beside every essay
(`components/AutumnBranch.tsx`, moved by `lib/branch-in-wind.ts`), lit by low evening sun, with its
shade on the paper. It sways slowly without end, scrolling stirs it, a little golden dust drifts
through the light, and at no fixed time one leaf falls, or two. The owner asked for it on
31 December 2026 in place of falling leaves and then of a branch's shadow; he turned down a whole
standing tree. It keeps out of the text column, and all of it fades while a diagram or a pull-out
passes. Phones never load it. The pictures come from Blender, with a CC0 sky and bark from Poly Haven.
Nothing else may loop. `components/LightsComeOn.tsx` lights each picture
slowly when the reader comes to it and raises the button and the pull-out from below,
once each; the reading text itself never moves.
Draw things lit and let the animation hold them back, so `prefers-reduced-motion`
simply shows them lit.

**Check at 375px and 320px.** Read `window.innerWidth` as well as `scrollWidth`:
phones widen the page to fit an overflowing element, which hides the overflow.

## Essay files

Markdown in `content/articles/`. The newest date leads the homepage.

```yaml
title:    "Headline"
question: "The question it answers, as people type it?"  # listed, and printed under the title
seoTitle: "Optional search title, under 60 characters"
excerpt:  "Meta description and standfirst. 150–158 characters, a full sentence."
date:     "YYYY-MM-DD"
updated:  "YYYY-MM-DD"        # only after a real revision
topic:    "Philosophy of Life" # exactly one of the five subjects
tags:     ["Epicurus", "..."] # 5–8 names and phrases people search for
image:    "/images/….jpg"     # lead photograph, also used on the homepage
imageAlt: "What the picture shows"
imageFocus: 12               # where the wide share crop sits: 0 top, 100 bottom, 50 if left out
faq:      # the three main questions, never more; shown on the page and sent to Google
  - question: "…"
    answer: "…"
sources:  # at least two, every link opened and checked; books may have no url
  - text: "Seneca, On the Shortness of Life, translated by John W. Basore"
    url: "https://…"
```

Two marks keep a long read from going grey. Use them sparingly or they stop working:

- `==a line==` draws a marker-pen highlight. Two or three per essay, on the
  sentences that carry the argument.
- `[pull] a line` on a line of its own makes a large pull-out. One per essay,
  near the middle, repeating a sentence already in the text. Leave a couple of
  paragraphs between it and the next wide image.

**Images: one or two per essay.** Rules and credits are in
`public/images/README.md`. Diagrams need a second, stacked drawing named
`<name>-phone.svg`, because desktop labels cannot be read on a phone.

## SEO

- Every route sets its own title, description, canonical, OG and Twitter card.
  Absolute URLs come from `lib/site.ts`; never hardcode an origin.
- JSON-LD lives in `lib/structured-data.ts` and must match what the page says.
- Sitemap, robots, feed, share pictures and `generateStaticParams` are generated from
  the essay files.
- Link previews, Google Discover and reading apps show `/article/<slug>/share.jpg`: a
  1200 by 675 crop of the essay's own picture, with no words on it, as Google advises
  (`lib/share-picture.ts`). Look at it before publishing and set `imageFocus` by eye.
- Every page's `alternates` comes from `pageAlternates()`, which names the feed as well.
  Without it, reading apps cannot follow the site from that page.
- Each essay links to at least one other essay inside its text, and lists its sources.
- After a new essay is live, run `npm run notify:search` (Bing and IndexNow). Google
  needs "Request indexing" in Search Console. Bing Webmaster Tools has the site too.
- One `<h1>` per page, no skipped heading levels, real alt text on every image.

## Code

- Next.js App Router, Next 16: `params` is a `Promise`. Use the generated
  `PageProps<'/route'>` helpers.
- Tailwind v4: configuration is `@theme` in `app/globals.css`. There is no
  `tailwind.config`.
- Server Components by default; `'use client'` only for real interactivity.
- Content reads go through `lib/markdown.ts`.
- lucide-react v1 has no brand icons. They live in `components/BrandIcons.tsx`.
- No X (Twitter) icon, link or share button. The owner had them removed. The hidden
  Twitter card tags stay: other apps read them for link previews.
- Pushing to `main` publishes the live site through Vercel.
