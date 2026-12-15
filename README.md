# Sadulla Kobayev · Transit Atlas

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

| Location | Purpose |
| --- | --- |
| `content/site.json` | Identity, profiles, education, skills, timeline and optional content |
| `content/projects.json` | Ordered case studies, illustrations, examples and comparison data |
| `content/ui.json` | EN and UZ interface copy |
| `src/` | Navigation, homepage spreads, globe markup, articles, charts and illustrations |
| `assets/style.css` | Tokens, typography, layouts and accessibility overrides |
| `assets/app.js` | Menu, local clock, project views and teaching interactions |
| `assets/globe.js`, `assets/relief.js` | Canvas projection, route controls and cached terrain shading |
| `assets/fonts/`, `assets/images/` | Locally hosted fonts, licenses and optimized images |
| `build.mjs` | Content validation, static rendering, social metadata, sitemap and favicon |
| `index.html`, `projects/`, `uz/`, `404.html` | Generated pages committed for branch-based publishing |
| `tests/` | Dependency-free checks and optional browser tests |

Keep source content and generated pages together in a commit. Only public portfolio material belongs here. The site collects no form submissions, loads no analytics and stores no visitor profile. External profiles open only on request.

## Future additions

A reviewed CV, an original portrait, verified credentials and a first article can be enabled in the content file. If the warehouse study later includes observations from a real facility, document permissions and separate them from the simulated dataset. A new professional focus can replace the current introduction, skills and featured project without a new template.
