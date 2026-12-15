import {
  mkdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
  rmSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import { header, footer, landing } from "./src/home.mjs";
import { project, post, topics } from "./src/articles.mjs";
import { icon, mark } from "./src/icons.mjs";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const json = (file) =>
  JSON.parse(readFileSync("content/" + file + ".json", "utf8"));
const site = json("site"),
  ui = json("ui"),
  items = json("projects");
const e = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const check = (ok, label) => {
  if (!ok) throw Error("Invalid or missing content · " + label);
};
const media = (path) =>
  check(
    /^assets\/[a-z0-9_./-]+$/i.test(path) &&
      !path.includes("..") &&
      existsSync(path),
    path,
  );
const link = (s) =>
  check(/^(?:https:\/\/|#[\w-]+$|\/assets\/)[^\s"<>]*$/.test(s), s);
for (const a of Object.values(site.profiles)) link(a);
for (const a of site.certificates) {
  link(a.url);
  if (a.url.startsWith("/assets/")) media(a.url.slice(1));
}
check(site.name.trim().includes(" "), "name");
check(
  site.nav.every((k) =>
    [
      "home",
      "projects",
      "about",
      "journey",
      "certificates",
      "journal",
      "skills",
      "education",
    ].includes(k),
  ),
  "navigation",
);
for (const lang of ["en", "uz"]) {
  for (const a of [...site.education, ...site.journey, ...site.certificates])
    check(a.title[lang], lang + " title");
  for (const a of [...site.education, ...site.journey])
    check(a.body[lang] && typeof a.year === "string", lang + " timeline");
  for (const k of Object.keys(ui.en)) check(ui[lang][k], lang + " " + k);
}
check(
  site.places.length > 1 &&
    site.places.every(
      ([lon, lat, en, uz, ...params]) =>
        Math.abs(lon) <= 180 &&
        Math.abs(lat) <= 90 &&
        en &&
        uz &&
        params.length === 3 &&
        params.every(Number.isFinite),
    ),
  "globe places",
);
for (const lang of ["en", "uz"]) {
  check(
    site.about[lang].length >= 2 && site.intro[lang],
    lang + " introduction",
  );
  for (const skill of site.skills)
    check(skill.label[lang] && skill[lang]?.length, lang + " skills");
}
for (const a of items) {
  if (a.comparison)
    check(
      a.comparison.length === 3 &&
        a.comparison.every(
          (row) =>
            row.length === 3 && row.every((n) => Number.isFinite(n) && n > 0),
        ),
      a.id + " comparison",
    );
  if (a.prices)
    check(
      a.prices.length === 2 &&
        a.prices.every(Number.isFinite) &&
        a.prices[1] > a.prices[0],
      a.id + " prices",
    );
}

for (const a of [...site.journey, ...site.education]) if (a.link) link(a.link);
for (const img of [site.portrait, site.resume, site.aboutImage].filter(Boolean))
  media(img);
for (const group of [items, site.journal]) {
  check(
    new Set(group.map((a) => a.id)).size === group.length,
    "duplicate slug",
  );
  for (const a of group) {
    check(/^[a-z0-9-]+$/.test(a.id), a.id);
    if (a.image) {
      media(a.image);
      if (group === site.journal) check(a.alt?.en && a.alt?.uz, a.id + " alt");
    }
    for (const lang of Object.keys(ui)) {
      if (group === items) {
        check(a.image, a.id);
        if (a.drawing)
          check(
            ["aisle", "interfaces"].includes(a.drawing) && a[lang].caption,
            a.id + " caption",
          );
        for (const field of [
          "title",
          "tag",
          "credit",
          "role",
          "summary",
          "alt",
          ...topics,
        ])
          check(a[lang]?.[field]?.trim(), a.id + " " + lang + " " + field);
      } else check(a.title[lang] && a.body[lang].length, a.id);
    }
  }
}
const nav = site.nav.filter(
  (k) => !["journal", "certificates"].includes(k) || site[k].length,
);
const routes = [];
const put = (file, html) => {
  mkdirSync(file.slice(0, file.lastIndexOf("/") + 1) || ".", {
    recursive: true,
  });
  writeFileSync(file, html + "\n");
};
const base = site.url;
const route = (lang, slug) => (lang === "en" ? "/" : "/" + lang + "/") + slug;
function page(lang, slug, item, kind) {
  const home = route(lang, ""),
    t = ui[lang],
    path = route(lang, slug),
    alt = route(lang === "en" ? "uz" : "en", slug);
  const isHome = kind === "home",
    is404 = kind === "404";
  const o = {
    t,
    lang,
    home,
    site,
    items,
    e,
    alt,
    nav,
    isHome,
    current: isHome
      ? "home"
      : kind === "article"
        ? "journal"
        : kind === "project"
          ? "projects"
          : "",
  };
  const body = isHome
    ? landing(o)
    : kind === "project"
      ? project(o, item)
      : kind === "article"
        ? post(o, item)
        : `<section class="wrap study"><h1>404<b>.</b></h1><p>${t.notFound}</p><a class="pill" href="/">${t.homeLink} ${icon("arrow")}</a></section>`;
  const title = e(
    (item
      ? (item[lang]?.title || item.title[lang]) + " — "
      : is404
        ? "404 — "
        : "") +
      site.name +
      (isHome
        ? " — " + t.type
        : item
          ? " · " + (kind === "article" ? t.journal : t.study)
          : ""),
  );
  const desc = e(
    item?.[lang]?.summary || item?.body?.[lang]?.[0] || site.intro[lang],
  );
  const image = base + "/" + (item?.image || "assets/images/share.jpg");
  const ld = isHome
    ? {
        "@type": "Person",
        name: site.name,
        affiliation: site.education.map((a) => ({
          "@type": "EducationalOrganization",
          name: a.title[lang],
        })),
        url: base + home,
        sameAs: Object.values(site.profiles),
      }
    : {
        "@type": "Article",
        headline: item?.[lang]?.title || item?.title?.[lang],
        image,
        author: { "@type": "Person", name: site.name, url: base + home },
      };
  const html = `<!doctype html>
<html lang="${lang}" id="top">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}"><meta name="theme-color" content="#f7f6f1">
<meta name="referrer" content="no-referrer"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
${
  is404
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${base + path}">
${["en", "uz", "x-default"].map((l) => `<link rel="alternate" hreflang="${l}" href="${base + route(l === "x-default" ? "en" : l, slug)}">`).join("\n")}
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:type" content="${item ? "article" : "website"}"><meta property="og:url" content="${base + path}">
<meta property="og:image" content="${image}"><meta property="og:image:alt" content="${e(item?.[lang]?.alt || item?.alt?.[lang] || site.name)}"><meta property="og:locale" content="${lang === "en" ? "en_US" : "uz_UZ"}">
<meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...ld }).replaceAll("<", "\\u003c")}</script>`
}
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/serif.woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
<script defer src="/assets/app.js"></script>
${isHome ? '<script defer src="/assets/relief.js"></script><script defer src="/assets/globe.js"></script>' : ""}
</head><body>${header(is404 ? { ...o, alt: "/uz/" } : o)}
<main id="main">${body}</main>${footer(o)}</body></html>`;
  if (!is404) routes.push(path);
  put(
    is404 ? "404.html" : path.slice(1) + "index.html",
    html.replace(/ +$/gm, ""),
  );
}
for (const lang of ["en", "uz"]) {
  page(lang, "", null, "home");
  for (const a of items) page(lang, "projects/" + a.id + "/", a, "project");
  for (const a of site.journal)
    page(lang, "journal/" + a.id + "/", a, "article");
}
page("en", "404.html", null, "404");
if (existsSync("sitemap.xml")) {
  const old = readFileSync("sitemap.xml", "utf8");
  for (const [, url] of old.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const p = new URL(url).pathname;
    if (
      /^\/(uz\/)?(projects|journal)\/[a-z0-9-]+\/$/.test(p) &&
      !routes.includes(p)
    )
      rmSync(p.slice(1) + "index.html", { force: true });
  }
}
put(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((p) => "<url><loc>" + base + p + "</loc></url>").join("\n")}\n</urlset>`,
);
put("robots.txt", "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml");
put(
  "favicon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><rect width="88" height="88" rx="17" fill="#151616"/><g color="#fff" transform="translate(5 23)">${mark.replace("viewBox", 'width="78" height="40" viewBox')}</g></svg>`,
);
console.log(routes.length + " public pages + 404");
