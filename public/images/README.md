# Images

One or two per essay. A picture has to add something the words cannot.

**Photographs and artworks.** Use real ones that are in the public domain or
clearly licensed for commercial use: the Library of Congress, the Met, the
Rijksmuseum, the Art Institute of Chicago, NASA, Wikimedia Commons (check each
file's licence). Make sure the picture shows what the text says it shows. Save as
`.jpg`, 1700 to 2000px wide where the source allows, so that it is sharp on every screen.
Next.js makes the smaller sizes.

**On the page** every wide picture is 672px across, the width of the text, and every tall one
is 448px. None is taller than the reader's screen, and all have the same soft corners. The
styles do this; do not crop a painting for it. Only diagrams run wider, because they have words
in them. Never save a picture with blank bars at its sides: the frame would go round the bars.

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
| `swimmers-clothes-lake-providence-1940.jpg` | Marion Post Wolcott, Farm Security Administration, 1940; Library of Congress, LCCN 2017877470, public domain. Cropped to remove the slide mount. |
| `daguerre-boulevard-du-temple-1838.jpg` | Louis Daguerre, *Boulevard du Temple*, about 1838; Wikimedia Commons, public domain. A detail, so that the two men can be found on a phone. |
| `art/backer-by-lamplight-1890.jpg` | Harriet Backer, *By Lamplight* (*Ved lampelys*), 1890, National Museum, Oslo; Google Art Project through Wikimedia Commons, public domain |
| `reading-dna-by-eye-1989.jpg` (`reading-the-genome.jpg` is the old copy with blank bars, kept for links already shared) | National Cancer Institute (John Crawford), public domain |
| `reading-library-of-congress.jpg` | Carol M. Highsmith; Library of Congress, dedicated to the public domain |
| `art/menzel-balcony-room-1845.jpg` | Adolph Menzel, *The Balcony Room*, 1845, Alte Nationalgalerie, Berlin; Wikimedia Commons, public domain |
| `art/hammershoi-young-oaks-1907.jpg` | Vilhelm Hammershøi, *Young Oaks* (*Unge ege*), 1907, KMS9202; SMK Open, public domain. Edges trimmed. |
| `art/munch-galloping-horse-1912.jpg` | Edvard Munch, *Galloping Horse* (*Galopperende hest*), 1910 to 1912, MM.M.00541, Munch Museum, Oslo; Google Art Project through Wikimedia Commons, public domain |
| `art/levitan-vladimirka-1892.jpg` | Isaac Levitan, *The Vladimirka Road* (*Владимирка*), 1892, Tretyakov Gallery, Moscow; Wikimedia Commons, public domain |
| `art/hammershoi-open-doors-1911.jpg` | Vilhelm Hammershøi, *Living room. The double doors stand open to a room beyond with a closed piano* (*Stue. Fløjdørene står åbne ind til et bagved liggende værelse med et lukket klaver*), 1911, KMS9204; SMK Open, public domain. Frame trimmed. |
| `art/kobke-limekiln-shore-1837.jpg` | Christen Købke, *Part of the bay near the limekiln, seen from the Strandpromenade towards the north* (*Parti af bugten ved Kalkbrænderiet*), 1837, KMS1700; SMK Open, public domain. Edges trimmed. |
| `art/perov-last-tavern-1868.jpg` | Vasily Perov, *The Last Tavern at the City Gates* (*Последний кабак у заставы*), 1868, Tretyakov Gallery, Moscow; Google Art Project through Wikimedia Commons, public domain. Edges trimmed. |
| `art/munch-night-saint-cloud-1890.jpg` | Edvard Munch, *Night in Saint-Cloud* (*Natt i Saint-Cloud*), 1890, NG.M.01111, National Museum, Oslo; Wikimedia Commons, public domain. Edges trimmed. |
| `art/hansen-elise-kobke-1850.jpg` | Constantin Hansen, *Portrait of a little girl, Elise Købke, with a cup in front of her*, 1850, KMS3388; SMK Open, public domain. Edges trimmed. |
| `art/van-gogh-gauguins-chair-1888.jpg` | Vincent van Gogh, *Gauguin's Chair* (*De stoel van Gauguin*), 1888, s0048V1962, Van Gogh Museum, Amsterdam (Vincent van Gogh Foundation); Wikimedia Commons, public domain. Edges trimmed. |
| `art/vallotton-woman-searching-cupboard-1901.jpg` | Félix Vallotton, *Woman Searching through a Cupboard* (*Femme fouillant dans un placard*), 1901, private collection; copy from The Eclectic Light Company, public domain (the painter died in 1925). Edges trimmed. |
| `art/vermeer-woman-reading-letter-1663.jpg` | Johannes Vermeer, *Woman Reading a Letter* (*Brieflezende vrouw*), about 1663, SK-C-251, Rijksmuseum, Amsterdam (on loan from the City of Amsterdam, A. van der Hoop Bequest); Rijksmuseum through Wikimedia Commons, CC0. |
| `art/friedrich-woman-at-window-1822.jpg` | Caspar David Friedrich, *Woman at a Window* (*Frau am Fenster*), 1822, A I 918, Alte Nationalgalerie, Berlin; Google Art Project through Wikimedia Commons, public domain |
| `art/ancher-sunlight-blue-room-1891.jpg` | Anna Ancher, *Sunlight in the Blue Room* (*Solskin i den blå stue*), 1891, Skagens Museum; Google Art Project through Wikimedia Commons, public domain (the painter died in 1935) |
| `art/kersting-man-reading-lamplight-1814.jpg` | Georg Friedrich Kersting, *Man Reading by Lamplight* (*Lesender Mann beim Lampenlicht*), 1814, no. 232, Kunst Museum Winterthur, Reinhart am Stadtgarten; Wikimedia Commons, public domain. Edges trimmed. |
| `art/friedrich-moonrise-over-the-sea-1822.jpg` | Caspar David Friedrich, *Moonrise over the Sea* (*Mondaufgang am Meer*), 1822, Alte Nationalgalerie, Berlin; Google Art Project, Wikimedia Commons, public domain |
| `art/church-twilight-in-the-wilderness-1860.jpg` | Frederic Edwin Church, *Twilight in the Wilderness*, 1860, 1965.233, The Cleveland Museum of Art; Cleveland Museum of Art Open Access, CC0. Frame trimmed. |
| `author-profile.jpg` | The editor's portrait, used on the About page |
| `time-memory-density`, `personality-polygenic`, `reading-two-paths` | Drawn for OmniPonder |
