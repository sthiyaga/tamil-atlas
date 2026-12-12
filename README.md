# தமிழ் நூல்வெளி · An Atlas of the Project Madurai Catalogue

An interactive 3D map of every entry in the Project Madurai list of works
(https://www.projectmadurai.org/pmworks.html, catalogue updated 20 May 2026).
Entries are linked by author, genre, collection and shared volume, and can be
filtered by estimated era and by shelf (the catalogue's genre field).

It is a **static page**, not a web app. There is no server, build step, database
or account: three files you can host anywhere that serves static files.

## Files

| File | Size | What it holds |
| --- | --- | --- |
| `index.html` | ~68 KB | The whole page: markup, CSS and the JavaScript that builds and draws the graph. |
| `data.js` | ~446 KB | `window.ATLAS`: the catalogue data, copied from the Project Madurai page. |
| `dates.js` | ~23 KB | `window.DATING`: the era table and the rules that give an entry an estimated date. |
| `descriptions.js` | ~70 KB | `window.DESCRIPTIONS`: short editorial descriptions of the classical works, in English and Tamil. |
| `README.md` | | This file. |

`index.html` loads `data.js`, `dates.js` and `descriptions.js` with plain
`<script>` tags, so all four files must stay in the same folder.

### What's in `descriptions.js`

One to three sentences on each classical work (entries dated before 1800), in
English and Tamil. Each text is a pair `{ en, ta }` built with `T(en, ta)`.
These are editorial and not from Project Madurai; the panel says so. The Tamil
versions were checked against the English for matching facts and numbers, but
should still be reviewed by a fluent Tamil reader.

- Rules are `[title regex, text, optional author regex]`; the first match wins,
  so specific rules come before general ones. Every volume of a work shares one text.
- 272 of the 276 classical entries have a description. Four are deliberately
  left blank: essays and criticism about a classic, a biography, and a modern
  retelling (Bharathidasan's Manimekalai Venba). A rule with text `null` skips an entry.
- Translations, commentaries and editions show the text under "About the
  original work"; original texts show it under "About this work".
- Entries from the 19th century, modern era or with an unknown date never show
  a description, even if a title matches.

### What's in `data.js`

Taken from the catalogue only. Shelves, sub-genres, collections and credit
splits are derived mechanically from the catalogue's own wording. Nothing else
is added.

- `source`: catalogue URL, update date, row count (1,310)
- `works`: 1,310 entries (1,142 distinct PM work numbers, since some works span several entries)
- `people`: 591 credited people
- `families`: 13 shelves
- `subs`: 47 genres within those shelves
- `collections`: 32 collections

There is no generator script in this folder. If the catalogue changes,
`data.js` has to be regenerated from `pmworks.html` separately.

### What's in `dates.js`

The catalogue gives no composition dates. Estimates come from widely accepted
scholarly dates for specific texts, or from the documented lifetime of a
credited author. Rules:

- Disputed dates, and names shared by several poets, go to "Date unknown".
- Translations, commentaries and editions are dated only through a dated
  original text, never by the translator.
- `dateWork()` returns an entry's era and, where known, a date range and note.

## Eras (sidebar section 1)

| id | Tamil | English | Years |
| --- | --- | --- | --- |
| `sangam` | சங்க காலம் | Sangam age | 300 BCE – 300 |
| `post` | சங்கம் மருவிய காலம் | Post-Sangam | 300 – 600 |
| `bhakti` | பக்தி காலம் | Bhakti age | 600 – 900 |
| `chola` | சோழர் காலம் | Chola age | 900 – 1300 |
| `late` | பிற்கால இடைக்காலம் | Later medieval | 1300 – 1800 |
| `c19` | 19ஆம் நூற்றாண்டு | 19th century | 1800 – 1900 |
| `modern` | நவீன காலம் | 1900 – today | 1900 – today |
| `unknown` | காலம் அறியப்படாதவை | Date unknown | |

## Shelves (sidebar section 2)

| id | Tamil | English |
| --- | --- | --- |
| `sangam` | சங்க இலக்கியம் | Sangam literature |
| `ethics` | நீதி நூல்கள் | Ethical works |
| `grammar` | இலக்கணம் | Grammar & lexicons |
| `epic` | காப்பியம் · புராணம் | Epics & puranas |
| `religion` | சமயம் | Religious works |
| `prabandham` | பிரபந்தம் · சிற்றிலக்கியம் | Prabandham (minor genres) |
| `novel` | நாவல் | Novels |
| `story` | சிறுகதை · கதை | Short stories & tales |
| `drama` | நாடகம் | Drama |
| `poetry` | கவிதை · பாடல் | Poetry & song |
| `essays` | கட்டுரை · ஆய்வு | Essays & criticism |
| `history` | வரலாறு | History & biography |
| `other` | பிற | Other |

## Languages (தமிழ் / English)

The switch next to the title changes the whole interface. The rule:

- **Catalogue data always stays in Tamil**: titles, author lines and genres, exactly
  as Project Madurai gives them.
- **Everything else follows the switch**: labels, era and shelf names, dates
  (கி.மு. / கி.பி. or BCE / CE), hints, the legend, the source note and descriptions.
- **English mode** adds help under every Tamil name: romanisation for titles and
  people, English names for eras and shelves.
- **Tamil mode** is fully Tamil, with no English glosses. The scholarly dating notes
  in `dates.js` exist only in English, so they're marked as English-only there.
- The page starts in the browser's language and remembers the choice for the visit.
  Interface strings live in the `STR` table (`en` and `ta`) in `index.html`.

## Using the page

- **Search**: titles (Tamil or romanised), people, genres or a PM number
  (for example `திருக்குறள்`, `kambar`, `அந்தாதி`, `425`). Enter opens the top result.
- **Layouts**:
  - *Catalogue* (default): entries grouped shelf by shelf.
  - *Timeline*: a flat grid, seen face-on. Eras run left to right (oldest
    first) and shelves top to bottom. Each cell packs its entries into a tidy
    block, so the size of a block is the count. Row labels give the shelf
    name, and in English mode its English name too. Each era header shows
    its name, date range and count, and each row ends with its count of
    undated entries. "Date unknown" sits in a dimmer grey strip on the
    right, so it doesn't dominate. People, genres and links are hidden here.
    Click an entry and the camera frames it together with its author's other
    entries, which light up across eras.
  - *Constellation*: a free force layout where each shelf forms its own
    cluster around its label.
- **Era filter**: pick an era to narrow the shelf list to that era (in Timeline
  it also zooms to that era's column). Click it again, or "All eras", to clear it.
- **Shelf filter**: pick a shelf to highlight it. Click it again to clear it
  (same behaviour as eras).
- **Detail panel**: click any node, or a search result, to open it. Entries
  show a short description (classical works only), author, genre, estimated date and related entries, with links back to
  Project Madurai. People show everything credited to them. Close with × or Escape.
- **Navigation**: in Catalogue and Constellation, drag to orbit and scroll to
  zoom. In Timeline the camera stays face-on: drag to pan, scroll to zoom.
  "Reset view" frames the current layout again.

## Colours

Each colour means one thing only:

- **Shelves**: a warm ramp from gold through orange and red to rose. Entry dots
  always take their shelf's colour, in every layout.
- **Eras**: one blue hue, palest for the oldest era and deepest for today.
  Grey for "Date unknown". Used for era swatches, the Timeline columns and
  their headers, never for dots. The undated entries in Timeline are grey too.
- **People**: teal.
- **Genres / collections**: cream.

The rest of the page uses a deep green-black background. Fonts come from
Google Fonts: Noto Serif Tamil for Tamil text and Geist for English text and
numbers. The canvas labels in the 3D view use Geist with Noto Serif Tamil as a
fallback, so mixed labels like கி.பி. 900 – 1300 render properly.

## Mobile

At 760 px wide or less the sidebar turns into a bottom sheet. Collapsed, it shows
the title, search and layout switch. The "Eras & shelves" button expands it to
the filters. The detail panel opens as a sheet from the bottom. The desktop
layout is unchanged.

## External dependencies

These load from CDNs at runtime, so the page needs an internet connection:

- `three@0.180.0` (esm.sh)
- `3d-force-graph@1` (esm.sh)
- `three-spritetext@1` (esm.sh)
- Noto Serif Tamil and Geist (fonts.googleapis.com)

For fully offline use, download these and point the imports at local copies.

## Running it locally

Serve the folder with any static file server and open `index.html`:

```bash
cd tamil-atlas
python3 -m http.server 4599
# then open http://localhost:4599/
```

To publish it, upload the folder to any static host (Vercel, Netlify, GitHub
Pages, S3).

## Change history (this chat)

- Separate colour palettes: blues for eras, warm colours for shelves, teal and
  cream kept for people and genres/collections.
- Clicking a selected shelf clears it, matching the era filter.
- Constellation layout: each entry and genre is pulled toward its own shelf
  cluster, so no entry lands in another shelf's cluster.
- Mobile layout with bottom sheets for the sidebar and detail panel.
- Intro text shortened to "Project Madurai list of works, linked by author,
  genre, collection and shared volume."
- Short descriptions of the classical works in the detail panel (`descriptions.js`).
- தமிழ் / English switch for the whole interface, with Tamil versions of every description.
- Timeline rebuilt as a flat era-by-shelf grid: face-on camera (pan and zoom,
  no orbit), packed cells, shelf row labels, era headers with dates and counts,
  a grey "Date unknown" strip, and same-author entries lit up and framed when
  you click an entry.
- Larger, brighter small labels in Timeline (English glosses, era dates and
  counts, row counts), set in Geist.
- Fix: Tamil date labels in Timeline (கி.மு. / கி.பி., இன்று) showed as empty
  boxes because the canvas font had no Tamil fallback.
