import { icon } from "./icons.mjs";
export const num = (i) => String(i + 1).padStart(2, "0");
export const sequence = (n, fn) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
export function display(s) {
  const words = s.split(" "),
    last = words.pop();
  return (words.length ? words.join(" ") + " " : "") + `<em>${last}</em>`;
}
export function pageTools(o) {
  const { home, lang, e, data } = o;
  const l = (a, b) => (lang === "en" ? a : b);
  const x = (v) => e(typeof v === "string" ? v : v[lang]);
  const url = (target) => {
    if (
      target.startsWith("https://") ||
      target.startsWith("/") ||
      target.startsWith("#")
    )
      return e(target);
    const [k, h] = target.split("#");
    return home + (k ? k + "/" : "") + (h ? "#" + h : "");
  };
  const title = (k) =>
    k
      ? x(
          data.chapters.find((a) => a.id === k)?.title ||
            data.studies.find((a) => "lab/" + a.id === k)?.title ||
            o.items.find((a) => "projects/" + a.id === k)?.[lang].title ||
            o.site.journal.find((a) => "journal/" + a.id === k)?.title ||
            k,
        )
      : o.t.home;
  const link = (k, label = title(k), cls = "inklink") =>
    `<a class="${cls}" href="${url(k)}">${label} ${icon("upRight")}</a>`;
  const type = (k) => x(data.topics[k] || k);
  const pic = (k, alt = "", lazy = true) =>
    `<img src="/${k.includes("/") ? k : "assets/images/" + k + ".webp"}" alt="${alt}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
  const date = (d) =>
    new Intl.DateTimeFormat(lang === "uz" ? "uz-UZ" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(d));
  const published = (k) => data.chapters.some((a) => a.id === k);
  return { l, x, url, title, link, type, pic, date, published };
}
export function plate(o, id) {
  const { data, pic, x, type, l } = o,
    a = data.gallery.find((v) => v.id === id);
  if (!a) return "";
  return `<figure id="${a.id}" class="plate ${id === "workspace" ? "portrait-detail" : ""}"><button type="button" data-enlarge aria-label="${l("Enlarge", "Kattalashtirish")} · ${x(a.title)}">${pic(a.image, x(a.title))}<span aria-hidden="true">+</span></button><figcaption><span class="mono">${type(a.type)}</span>${x(a.description)}</figcaption></figure>`;
}
export function showArchiveFiles(o, a) {
  const { e, l } = o;
  const pdf = a.pdf
    ? `<details class="pdf"><summary>${l("Preview PDF", "PDFni ko‘rish")}</summary><object data="/${a.pdf}" type="application/pdf" aria-label="PDF"><a href="/${a.pdf}">${l("Open", "Ochish")} PDF</a></object></details>`
    : "";
  return (
    pdf +
    (a.gallery || []).map((id) => plate(o, id)).join("") +
    (!a.file && !a.pdf
      ? ""
      : `<a class="inklink" download href="/${e(a.file || a.pdf)}">${l("Download", "Yuklab olish")} ${icon("down")}</a>`)
  );
}
export function directory(o, full = false) {
  const { data, site, items, lang, l, x, title, url } = o;
  let rows = [
    { id: "", label: o.t.home, group: 0 },
    ...data.chapters
      .filter((a) => !full || a.id !== "atlas")
      .map((a) => ({ ...a, label: x(a.title) })),
  ];
  if (full)
    rows = rows.concat(
      data.archive.map((a) => ({
        id: "archive#" + a.id,
        label: x(a.title),
        group: 3,
      })),
      items.map((a) => ({
        id: "projects/" + a.id,
        label: x(a[lang].title),
        group: 3,
      })),
      site.journal.map((a) => ({
        id: "journal/" + a.id,
        label: x(a.title),
        group: 4,
      })),
      data.books.map((a) => ({
        id: "reading#" + a.id,
        label: x(a.title),
        group: 5,
      })),
      data.studies.map((a) => ({
        id: "lab/" + a.id,
        label: x(a.title),
        group: 6,
      })),
      data.experiments.map((a) => ({
        id: "lab#" + a.id,
        label: x(a.title),
        group: 6,
      })),
    );
  const labels = [
    l("Work & experiments", "Ishlar va tajribalar"),
    l("Study & reading", "Ta’lim va mutolaa"),
    l("Personal", "Shaxsiy"),
    l("Case studies", "Loyihalar tahlili"),
    title("journal"),
    title("reading"),
    title("lab"),
  ];
  return `<div class="directory" data-filter><div class="finder"><span aria-hidden="true">⌕</span><input type="search" autocomplete="off" placeholder="${full ? l("Search the atlas", "Atlasdan qidirish") : l("Find a chapter", "Bobni qidirish")}" aria-label="${l("Search", "Qidirish")}"></div><div class="groups">${labels
    .map((g, i) => {
      let set = rows.filter((a) => a.group === i);
      return set.length
        ? `<section data-group><h2 class="mono kicker">${g}</h2>${set.map((r) => `<a data-record ${r.id === (o.chapterId || "") && !o.current?.match(/projects|journal/) ? 'aria-current="page"' : ""} href="${url(r.id)}"><small class="mono">${num(rows.indexOf(r) - 1)}</small>${r.label} ${icon("upRight")}</a>`).join("")}</section>`
        : "";
    })
    .join("")}</div>${empty(o)}</div>`;
}
export function empty({ l }) {
  return `<p data-none hidden role="status">${l("No matches. Try another term.", "Mos yozuv topilmadi. Boshqa so‘zni sinab ko‘ring.")}</p>`;
}
export function filters(o, list, modes = false) {
  const { l, type, t } = o;
  return `<div class="filterbar"><div class="finder"><span aria-hidden="true">⌕</span><input type="search" aria-label="${l("Search", "Qidirish")}" placeholder="${l("Search", "Qidirish")}"></div>
 <select aria-label="${l("Category", "Toifa")}"><option value="">${l("All categories", "Barcha toifalar")}</option>${[...new Set(list)].map((k) => `<option value="${k}">${type(k)}</option>`).join("")}</select>
 ${modes ? `<div class="modes">${["list", "gallery"].map((k, i) => `<button data-mode="${k}" aria-pressed="${!i}" aria-label="${t[k]}" title="${t[k]}">${icon(k)}</button>`).join("")}</div>` : ""}
 <output class="mono" data-count>${list.length}</output></div>`;
}
export function readingTime(a, lang) {
  return Math.max(
    1,
    Math.ceil(a.body[lang].join(" ").trim().split(/\s+/).length / 190),
  );
}
export function ornament(style) {
  let inner = "";
  if (style === "chess")
    inner = sequence(
      64,
      (i) =>
        `<rect x="${(i % 8) * 31 + 196}" y="${Math.floor(i / 8) * 31 + 36}" width="31" height="31" fill="${i === 35 ? "#ff5027" : (i + Math.floor(i / 8)) % 2 ? "#232423" : "#efede5"}"/>`,
    );
  else if (style === "arch")
    inner = sequence(
      27,
      (i) =>
        `<path d="M${80 + i * 8} 345V206Q${80 + i * 8} ${80 + i * 5} 320 ${12 + i * 7}Q${560 - i * 8} ${80 + i * 5} ${560 - i * 8} 206V345" stroke="${i % 9 ? "currentColor" : "#f64b24"}"/>`,
    );
  else if (style === "circuit")
    inner = sequence(
      40,
      (i) =>
        `<ellipse rx="${40 + i * 3}" ry="${130 - i * 2}" cx="320" cy="160" transform="rotate(${i * 5} 320 160)" stroke="${i < 18 ? "#fa4820" : "currentColor"}"/>`,
    );
  else
    inner = sequence(
      43,
      (i) =>
        `<path stroke="${i > 16 && i < 26 ? "#ff4c23" : "currentColor"}" d="M-5 ${90 + i * 4}C195 ${95 + i * 3} 170 ${294 - i * 5.7} 310 ${120 + i * 3}S445 ${Math.sin(i / 18) * 270 - 60} 645 ${90 + i * 4}"/>`,
    );
  return `<svg class="engrave" viewBox="0 0 640 320" fill="none" aria-hidden="true">${inner}</svg>`;
}
