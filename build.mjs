import { chapter, dialogs } from "./src/chapters.mjs";
import { publication } from "./src/collections.mjs";
import { pageTools } from "./src/parts.mjs";
import {
  mkdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
  rmSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import { header, footer, landing } from "./src/home.mjs";
import { project, topics } from "./src/articles.mjs";
import { icon, mark } from "./src/icons.mjs";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const json = (file) =>
  JSON.parse(readFileSync("content/" + file + ".json", "utf8"));
const visible = (rows) => rows.filter((a) => a.status === "published");
const site = json("site"),
  ui = json("ui"),
  items = visible(json("projects"));
for (const key of ["certificates", "education", "journey", "skills"])
  site[key] = visible(site[key]);
site.journal = visible(json("journal"));
const data = Object.fromEntries(
  [
    "archive",
    "experiments",
    "studies",
    "interests",
    "knowledge",
    "gallery",
    "chapters",
    "books",
  ].map((k) => [k, visible(json(k))]),
);
data.goals = Object.fromEntries(
  Object.entries(json("goals")).map(([k, v]) => [k, visible(v)]),
);
data.topics = json("topics");
data.chapters = data.chapters.filter(
  (a) => a.id !== "credentials" || site.certificates.length,
);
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
const ids = data.chapters.map((a) => a.id);
check(
  site.nav.every((k) => ids.includes(k)),
  "navigation",
);
for (const [key, entries] of Object.entries(data)) {
  if (!Array.isArray(entries)) continue;
  check(
    new Set(entries.map((a) => a.id)).size === entries.length,
    key + " duplicate",
  );
  for (const a of entries) {
    check(
      /^[a-z0-9-]+$/.test(a.id) && a.title?.en && a.title?.uz,
      key + " id/title",
    );
    for (const file of [a.image, a.pdf, a.file].filter(Boolean)) media(file);
    if (a.target?.startsWith("https:")) link(a.target);
    if (a.model)
      check(["stock", "picking", "market"].includes(a.model), "unknown model");
  }
}
for (const j of site.journal) {
  check(j.date && Number.isFinite(Date.parse(j.date)), j.id + " date");
  for (const [, url] of j.references || [])
    if (url.startsWith("https:")) link(url);
}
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
  check(site.intro[lang], lang + " introduction");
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
import { study } from "./src/studies.mjs";
import { validate, dimensions, verifyPages } from "./src/checks.mjs";
const mediaIndex = validate({
  site,
  data,
  items,
  media: json("media-manifest"),
  claims: json("evidence"),
});
const outputs = new Map();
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
    data,
    chapterId:
      kind === "study"
        ? "lab"
        : kind === "chapter"
          ? item.id
          : kind === "project"
            ? "work"
            : kind === "article"
              ? "journal"
              : "",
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
  Object.assign(o, pageTools(o));
  const body =
    kind === "study"
      ? study(o, item)
      : kind === "chapter"
        ? chapter(o, item)
        : isHome
          ? landing(o)
          : kind === "project"
            ? project(o, item)
            : kind === "article"
              ? publication(o, item)
              : `<section class="wrap study"><h1>404<b>.</b></h1><p>${t.notFound}</p><div class="rowlinks"><a class="pill" href="/">${t.homeLink} ${icon("arrow")}</a>${o.link("work")}${o.link("atlas")}</div></section>`;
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
          ? " · " +
            (["chapter", "study"].includes(kind)
              ? "SK. Atlas"
              : kind === "article"
                ? t.journal
                : t.study)
          : ""),
  );
  const desc = e(
    item?.deck?.[lang] ||
      item?.[lang]?.summary ||
      item?.body?.[lang]?.[item?.layout ? 1 : 0] ||
      site.intro[lang],
  );
  const image = base + "/" + (item?.image || "assets/images/share.jpg");
  const ld = ["chapter", "study"].includes(kind)
    ? { "@type": "WebPage", name: item.title[lang], url: base + path }
    : isHome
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
          ...(item?.date ? { datePublished: item.date } : {}),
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
<meta property="og:type" content="${item && !["chapter", "study"].includes(kind) ? "article" : "website"}"><meta property="og:url" content="${base + path}">
<meta property="og:image" content="${image}"><meta property="og:image:alt" content="${e(item?.[lang]?.alt || item?.alt?.[lang] || site.name)}"><meta property="og:locale" content="${lang === "en" ? "en_US" : "uz_UZ"}">
<meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...ld }).replaceAll("<", "\\u003c")}</script>`
}
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/serif.woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
<link rel="stylesheet" href="/assets/volume.css">
<script defer src="/assets/app.js"></script>
<script defer src="/assets/volume.js"></script>
<link rel="stylesheet" href="/assets/motion.css">
<script defer src="/assets/motion.js"></script>
${isHome || kind === "study" ? '<script defer src="/assets/models.js"></script><script defer src="/assets/instruments.js"></script>' : ""}
${kind === "chapter" && o.chapterId === "lab" ? '<script defer src="/assets/models.js"></script><script defer src="/assets/bench.js"></script>' : ""}
${isHome ? '<script defer src="/assets/relief.js"></script><script defer src="/assets/globe.js"></script>' : ""}
</head><body>${header(is404 ? { ...o, alt: "/uz/" } : o)}
<main id="main">${body}</main>${footer(o)}${dialogs(o)}</body></html>`;
  if (!is404) routes.push(path);
  outputs.set(path, dimensions(html.replace(/ +$/gm, ""), mediaIndex));
}
for (const lang of ["en", "uz"]) {
  page(lang, "", null, "home");
  for (const a of data.studies) page(lang, "lab/" + a.id + "/", a, "study");
  for (const a of data.chapters) page(lang, a.id + "/", a, "chapter");
  for (const a of items) page(lang, "projects/" + a.id + "/", a, "project");
  for (const a of site.journal)
    page(lang, "journal/" + a.id + "/", a, "article");
}
page("en", "404.html", null, "404");
verifyPages(outputs);
for (const [path, text] of outputs)
  put(path === "/404.html" ? "404.html" : path.slice(1) + "index.html", text);
if (existsSync("sitemap.xml")) {
  const old = readFileSync("sitemap.xml", "utf8");
  for (const [, url] of old.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const p = new URL(url).pathname;
    if (
      /^\/(uz\/)?((projects|journal|lab)\/)?[a-z0-9-]+\/$/.test(p) &&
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
