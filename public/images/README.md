# Images

One or two per essay. A picture has to add something the words cannot.

**Photographs and artworks.** Use real ones that are in the public domain or
clearly licensed for commercial use: the Library of Congress, the Met, the
Rijksmuseum, the Art Institute of Chicago, NASA, Wikimedia Commons (check each
file's licence). Make sure the picture shows what the text says it shows. Save as
`.jpg`, at least 1200px wide where the source allows. Next.js makes the smaller sizes.

Paintings go in `art/`. Photographs are tinted slightly to sit on the paper; paintings
in that folder keep their own colours.

**Diagrams.** SVG, transparent ground, in the ink and rust tokens. Draw each one
twice: `name.svg` for wide screens and `name-phone.svg`, stacked, 700 units wide
with nothing smaller than 27 units. The phone version is picked up automatically.

**Alt text** describes what the picture shows. A diagram's alt text must be true of
both versions, so avoid "left" and "right". **Captions** carry the credit.

A missing file never breaks the page: the build prints a warning and leaves a
reserved frame. Fix it before publishing.

## In use

| File | Credit |
| --- | --- |
| `endless-summer-1940-photo.jpg` | Marion Post Wolcott, Farm Security Administration; Library of Congress, public domain. Cropped to remove the side bars. |
| `reading-the-genome.jpg` | National Cancer Institute (John Crawford), public domain |
| `reading-library-of-congress.jpg` | Carol M. Highsmith; Library of Congress, dedicated to the public domain |
| `art/menzel-balcony-room-1845.jpg` | Adolph Menzel, *The Balcony Room*, 1845, Alte Nationalgalerie, Berlin; Wikimedia Commons, public domain |
| `art/hammershoi-young-oaks-1907.jpg` | Vilhelm Hammershøi, *Young Oaks* (*Unge ege*), 1907, KMS9202; SMK Open, public domain. Edges trimmed. |
| `author-profile.jpg` | The editor's portrait, used on the About page |
| `time-memory-density`, `personality-polygenic`, `reading-two-paths` | Drawn for OmniPonder |
