# Design system · In Transit

The opening spread pairs Sadulla’s name with a globe anchored in Tashkent. The black SK ligature and vermilion full stop repeat in the favicon, display headings and footer. The globe’s route markers carry the same accent into the warehouse study.

## Tokens

Edit the `:root` block in `assets/style.css`. Globe drawing constants live at the start of `assets/globe.js`. The mark is in `src/icons.mjs`.

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | #F8F8F6 | Main background |
| `--wash` | #EEEFEB | About spread and worked examples |
| `--ink` | #141515 | Headlines and primary actions |
| `--muted` | #535653 | Reading text |
| `--line` | #D3D4CF | Dividers |
| `--hot` | #FF481E | Punctuation, locations and graphic marks |
| `--rust` | #B62C09 | Accent text on light surfaces |
| `--max` | 1440 px | Content width ceiling |
| `--gutter` | 6.2 vw | Desktop page inset |
| `--space` | 70–124 px | Section rhythm on larger screens |

Inter Variable carries the reading and display type. Use weight 640 for the name and 595 for titles. DM Mono labels the origin, local time, categories and chart outputs. Preserve the tracking and responsive line heights in the CSS when changing copy. Avoid using bright orange for small text on paper.

## Layout and interaction

- The opening spread uses a 46/54 split. Below 721 px, it stacks in reading order. Navigation collapses at 900 px. The globe permits vertical page scrolling and pinch zoom.
- The project gallery uses one wide lead story and smaller follow-ups. Its list view keeps thumbnails for orientation. The first timeline entry opens by default.
- A case study has an overview, a concept image, chapter links, the ten remaining chapters and a next-project link. In the gallery, compose images for central cropping at both wide and narrow ratios.
- Use the arrow keys to turn the globe, Home to recenter and the pause button to stop movement. Stationary land is cached in an offscreen canvas. Moving routes stop outside the viewport and when the document is hidden. Reduced motion stops autonomous movement and transitions. The local time comes from the browser’s clock using Asia/Tashkent.
- With scripts disabled, reading, navigation, languages, project pages and the timeline remain available. The globe becomes an illustration. All warehouse comparisons are visible. The price slider requires JavaScript.

## Media and provenance

The globe uses an orthographic projection. `assets/land.js` stores sampled longitude spans on 211 latitude bands from [Natural Earth 1:110m land](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/), [public domain](https://www.naturalearthdata.com/about/terms-of-use/). Routes illustrate connections. No flight feed or visitor coordinates are used.

The warehouse and AELDIS covers are AI-generated concept illustrations. The rent cover is an original procedural column study. The fallback globe and the 1200 × 630 sharing image are renderings of the site. Inter and DM Mono are self-hosted Latin WOFF2 files with their SIL Open Font Licenses in `assets/fonts/`. GitHub and LinkedIn marks identify outgoing links.

Refresh `assets/images/share.jpg` after a major identity change. Keep the fallback globe aligned with the canvas preset and replace any concept art with screenshots only after redacting personal information.
