# Sadulla Kobayev · SK. Atlas · Volume III

A bilingual student portfolio about logistics, data science and intelligent systems. The interactive globe uses a local shaded-relief map, selectable cities and illustrated routes from Tashkent. The three studies cover a simulated warehouse, a personal assistant and a regression exercise.

**English** uses the root URL. **O‘zbekcha** starts at `/uz/`. Each project has its own URL in both languages. A static page generator produces the HTML and metadata. The browser needs no framework, account, API key or external font service.

## Start here

Use Node.js 20 or newer. The generator and static tests require no package installation. Run these commands in the repository root to regenerate the site, check its internal links and serve it on your computer.

```sh
node build.mjs
node tests/static.mjs
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:4173/). In Windows PowerShell, `py -m http.server 4173 --bind 127.0.0.1` also works with the Python launcher. Paths start at the domain root, so serve the repository over HTTP.

## Guides

- [Kontent qo‘shish va tarjimalar](docs/CONTENT.md)
- [Design system and motion](docs/DESIGN.md)
- [Sinov natijalari](docs/QA.md)
- [GitHub Pages, tekshiruv va qaytarish](docs/DEPLOYMENT.md)

## Repository map

| Path | Responsibility |
| --- | --- |
| `content/*.json` | Bilingual text, publication flags, study materials, book notes and navigation |
| `build.mjs` | Validates entries, builds both languages and removes retired routes from the previous sitemap |
| `src/home.mjs`, `atlas.mjs`, `spreads.mjs` | Shared masthead, globe, work, skills and timeline |
| `src/chapters.mjs`, `collections.mjs`, `parts.mjs` | Section templates, index, reader, gallery, archive and publication helpers |
| `src/articles.mjs`, `figures.mjs`, `examples.mjs` | Project template, original SVG diagrams and examples |
| `src/laboratory.mjs`, `assets/models.js`, `assets/bench.js` | Experiment markup, pure calculations and controls |
| `assets/style.css`, `assets/volume.css` | Base identity and expanded chapters |
| `assets/app.js`, `volume.js`, `globe.js`, `relief.js` | Local interactions, filtering, route links and globe rendering |
| `assets/images/`, `assets/fonts/` | Optimised media and type licenses |
| `tests/` | Deterministic generation checks and browser tests |
| `index.html`, `*/index.html`, `uz/`, `404.html` | Generated Pages output, tracked alongside the sources |

## Exploring this edition

Open **Atlas index** or press Ctrl/⌘ + K to find a chapter. The full index also searches project titles, books, experiments and notes. Try the following paths on the local server.

- [Logistics](http://127.0.0.1:4173/knowledge/) → [choose six pick stops](http://127.0.0.1:4173/lab/#picking) → [compare a different, simulated warehouse study](http://127.0.0.1:4173/projects/warehouse-digital-twin/#results).
- [Economics](http://127.0.0.1:4173/academic/) → [change a rate](http://127.0.0.1:4173/journal/changing-base/) → [inspect a supply curve](http://127.0.0.1:4173/lab/#market).
- [Reading room](http://127.0.0.1:4173/reading/) → [personal interests](http://127.0.0.1:4173/beyond/) → [the next questions](http://127.0.0.1:4173/now/).

This branch is a review copy. Check the public wording, AI credits, experimental limits, and all media before approving publication. Files in a public Git history remain accessible even when a draft is omitted from HTML. Keep confidential material outside this repository.
