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
| `index.html` | ~48 KB | The whole page: markup, CSS and the JavaScript that builds and draws the graph. |
| `data.js` | ~448 KB | `window.ATLAS`: the catalogue data, copied from the Project Madurai page. |
| `dates.js` | ~24 KB | `window.DATING`: the era table and the rules that give an entry an estimated date. |
| `descriptions.js` | ~28 KB | `window.DESCRIPTIONS`: short editorial descriptions of the classical works. |
| `README.md` | | This file. |

`index.html` loads `data.js`, `dates.js` and `descriptions.js` with plain
`<script>` tags, so all four files must stay in the same folder.

### What's in `descriptions.js`

One to three sentences in English on each classical work (entries dated before
1800). These are editorial and not from Project Madurai; the panel says so.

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

## Using the page

- **Search**: titles (Tamil or romanised), people, genres or a PM number
  (for example `திருக்குறள்`, `kambar`, `அந்தாதி`, `425`). Enter opens the top result.
- **Layouts**:
  - *Catalogue* (default): entries grouped shelf by shelf.
  - *Timeline*: entries placed in era bands from oldest to today.
  - *Constellation*: a free force layout where each shelf forms its own
    cluster around its label.
- **Era filter**: pick an era to narrow the shelf list to that era. Click it
  again, or "All eras", to clear it.
- **Shelf filter**: pick a shelf to highlight it. Click it again to clear it
  (same behaviour as eras).
- **Detail panel**: click any node, or a search result, to open it. Entries
  show a short description (classical works only), author, genre, estimated date and related entries, with links back to
  Project Madurai. People show everything credited to them. Close with × or Escape.
- **Navigation**: drag to orbit, scroll to zoom.

## Colours

Each colour means one thing only:

- **Shelves**: a warm ramp from gold through orange and red to rose. Entry dots
  always take their shelf's colour, in every layout.
- **Eras**: one blue hue, palest for the oldest era and deepest for today.
  Grey for "Date unknown". Used for era swatches and the Timeline bands, never
  for dots.
- **People**: teal.
- **Genres / collections**: cream.

The rest of the page uses a deep green-black background, with Noto Serif Tamil
(Google Fonts) for Tamil text.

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
- Noto Serif Tamil (fonts.googleapis.com)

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
