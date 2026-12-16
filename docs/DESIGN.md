# SK. Atlas · Volume III · Design system

The opening spread pairs Sadulla’s name with a globe centred on routes from Tashkent. The SK ligature ends in a vermilion square. Route stops, case-study numbers, diagram marks and timeline nodes echo it. The arc from a selected destination becomes the route between receiving and dispatch. The mountain pass appears later, in the personal introduction.

## Tokens

The main `:root` block in `assets/style.css` controls the page. Smaller viewports adjust the spacing and type scale. The globe renderer in `assets/globe.js` uses a separate high-contrast stroke palette for the two terrain views. The vector mark lives in `src/icons.mjs`.

| Token | Value | Purpose |
| --- | --- | --- |
| `--paper` | #F7F6F1 | Page surface |
| `--wash` | #EEEDE6 | About spread and worked examples |
| `--ink` | #1A1A17 | Headlines and calls to action |
| `--muted` | #555650 | Secondary text |
| `--line` | #D4D3CD | Dividers |
| `--hot` | #FA4820 | Punctuation, locations and graphic marks |
| `--rust` | #AF330E | Accent text on light surfaces |
| `--max` | 1440 px | Content width ceiling |
| `--gutter` | 6.2 vw | Desktop page inset |
| `--space` | 70–124 px | Desktop section spacing |
| `--gap` | 36–90 px | Space between project image and copy |

Inter Variable carries body text and the first name at weight 565. Instrument Serif Italic distinguishes the surname, the final word in section titles and the main takeaway from each study. DM Mono labels the origin, local time, categories and readings. Use rust for small accent text. Reserve bright orange for graphic marks and controls with a second visual cue.

## Layout and interaction

- The opening spread uses a 46/54 split. It stacks below 721 px. Navigation collapses at 900 px. The globe allows vertical page scrolling and pinch zoom.
- Alternating project spreads pair a cropped cover with a short question, context and a link. The compact index keeps thumbnails for orientation. Browsers supporting same-origin view transitions can carry a cover across pages. All project links are ordinary anchors.
- Each study has an overview, attribution, a concept image, chapter links, eleven chapters and a next-project link. Optional inline illustrations and comparison tools use SVG, HTML or both. Use `src/figures.mjs` for new illustration types. Numeric results remain readable as text.
- The timeline combines education and projects. Leave uncertain years empty. Each title opens a native disclosure. More than one step can stay open for comparison.
- The globe can be turned by dragging, the arrow buttons or keyboard arrows. Home restores the initial view. Choosing a dot highlights one path and shows the approximate great-circle distance. The light button swaps terrain styles. Pause stops the moving markers. The browser clock shows local time in Asia/Tashkent.
- The terrain is rendered at lower resolution while dragging, then redrawn once at rest. Highlights reuse the last terrain bitmap. The animation pauses outside the viewport and while the tab is hidden. Reduced motion disables automatic motion, smooth scrolling and scene transitions.
- With scripts disabled, reading, navigation, language links and the timeline remain available. The globe becomes an illustration. All warehouse comparisons are visible. The live price exercise needs JavaScript.

## A World in Motion

The globe and distribution plate share 91 positions along a line. `assets/motion.js` interpolates the projected flight and the SVG path in page coordinates. Progress follows native scrolling in either direction, so keyboard navigation and deep links bypass the effect. The destination stays on the page if Canvas cannot initialise. The route picker also offers a text list. On narrow screens, leave space for gestures and stack the illustration below the call to action.

Use `assets/motion.css` for the print plate, plot, tools and closing spread. The project covers reveal as they enter the viewport. The demand plot introduces the numerical lab. The horizon returns at contact. The pause setting uses the local key `atlas.pause`. System reduced motion takes precedence. Avoid encoding meaning only in animation or colour. A legend, exact value and sentence accompany the stacked bar. The forecast has a table and the route has a written path.

## Media and provenance

The canvas uses an orthographic projection. The 2816 × 1408 grayscale WebP combines a rasterized [Natural Earth 1:50m land mask](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) with [1:50m shaded relief](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/). See [Natural Earth terms of use](https://www.naturalearthdata.com/about/terms-of-use/). Terrain shading conveys form. The texture does not encode measured heights. City-centre distances use a spherical Earth with a 6371 km radius. The illustrative arcs are shaped for legibility. The site uses no flight feed or visitor coordinates.

The warehouse, AELDIS and railway images are AI-generated illustrations. The rent cover is an original procedural column study. The warehouse junction illustrates a routing problem. The AELDIS graphic represents two interfaces. Neither diagram contains private records. The rent curves use the two listed prices and the same functions as the numeric readout.

Inter, Instrument Serif Italic and DM Mono are self-hosted Latin WOFF2 files. Their SIL Open Font Licenses are in `assets/fonts/`. GitHub and LinkedIn marks identify outgoing links.

Refresh `assets/images/share.jpg` at 1200 × 630 after major identity changes. Keep `globe.webp` aligned with the canvas preset. Check that any future screenshot contains only public information.

## Volume III

The chapter scale in `assets/volume.css` uses `--chapter` for display titles, `--sub` for section headings and `--edge` for local spacing. Headings share the opening spread’s change of typeface. Keep the mono labels short. The chapter number, short introduction and related links give each section a place in the volume. The header reserves four destinations. The complete index is a normal page that is usable without a dialog.

All 36 images in the editorial brief were considered as references. Their strongest ideas informed hierarchy, sequencing, archive density, photographic crops and navigation. The site uses original layouts. No third-party reference pages or publisher book jackets are bundled.

- The knowledge map arranges subjects around one hub. Select a node to reveal its question, neighbours and a link into the work. A node describes a learning interest. Its size and position convey no proficiency score.
- The laboratory pairs a dark drawing surface with a light explanation. Prices, stock and route lengths are illustrative. Assumptions and text equivalents remain beside the controls.
- A book is identified by geometric line work, title and author. Generative covers use one of seven original SVG studies. The catalogue switches from seven to four, three and finally two columns.
- The archive has a dense list for finding a title and a visual layout for browsing. Items can link across the atlas. Dates, categories, reading time and supporting material appear where available.
- The timeline path opens native details. The journal uses a narrow reading measure, a wider image, optional formula panels and a working example. The print stylesheet removes navigation from the résumé.

The port, stadium, moon and open-book images are AI-generated concept illustrations. The AXON 2 warehouse interface, AELDIS navigation, ML2 histograms and presentation heading are cropped excerpts supplied for this edition. AXON 3 measurements belong to the separate simulation documented in the earlier Atlas. AELDIS contains only an interface excerpt. Never commit full private screenshots, local paths, or unreviewed documents.
