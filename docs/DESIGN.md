# Transit Atlas · Design system

The opening spread pairs Sadulla’s name with a globe centred on routes from Tashkent. The SK ligature ends in a vermilion square. Route stops, case-study numbers, diagram marks and timeline nodes echo it. Freight moving through a mountain pass connects the global opening to an individual story about waiting time in a warehouse.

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
- Each study has an overview, attribution, a concept image, chapter links, ten chapters and a next-project link. Optional inline illustrations and comparison tools use SVG, HTML or both. Use `src/figures.mjs` for new illustration types. Numeric results remain readable as text.
- The timeline combines education and projects in year order. Clicking the year or the title opens a native disclosure. More than one step can stay open for comparison.
- The globe can be turned by dragging, the arrow buttons or keyboard arrows. Home restores the initial view. Choosing a dot highlights one path and shows the approximate great-circle distance. The light button swaps terrain styles. Pause stops the moving markers. The browser clock shows local time in Asia/Tashkent.
- The terrain is rendered at lower resolution while dragging, then redrawn once at rest. Highlights reuse the last terrain bitmap. The animation pauses outside the viewport and while the tab is hidden. Reduced motion disables automatic motion, smooth scrolling and scene transitions.
- With scripts disabled, reading, navigation, language links and the timeline remain available. The globe becomes an illustration. All warehouse comparisons are visible. The live price exercise needs JavaScript.

## Media and provenance

The canvas uses an orthographic projection. The 2816 × 1408 grayscale WebP combines a rasterized [Natural Earth 1:50m land mask](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) with [1:50m shaded relief](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/). See [Natural Earth terms of use](https://www.naturalearthdata.com/about/terms-of-use/). Terrain shading conveys form. The texture does not encode measured heights. City-centre distances use a spherical Earth with a 6371 km radius. The illustrative arcs are shaped for legibility. The site uses no flight feed or visitor coordinates.

The warehouse, AELDIS and railway images are AI-generated illustrations. The rent cover is an original procedural column study. The warehouse junction illustrates a routing problem. The AELDIS graphic represents two interfaces. Neither diagram contains private records. The rent curves use the two listed prices and the same functions as the numeric readout.

Inter, Instrument Serif Italic and DM Mono are self-hosted Latin WOFF2 files. Their SIL Open Font Licenses are in `assets/fonts/`. GitHub and LinkedIn marks identify outgoing links.

Refresh `assets/images/share.jpg` at 1200 × 630 after major identity changes. Keep `globe.webp` aligned with the canvas preset. Check that any future screenshot contains only public information.
