import {
  plate,
  filters,
  empty,
  showArchiveFiles,
  readingTime,
  display,
  num,
  ornament,
  sequence,
} from "./parts.mjs";
import { illustration } from "./figures.mjs";
import { icon } from "./icons.mjs";
export function archive(o, academic = false) {
  const { data, items, lang, l, link, pic, x, type } = o;
  const main = items.map((a) => ({
    id: a.id,
    category: a.prices ? "data" : "prototype",
    title: a[lang].title,
    description: a[lang].synopsis || a[lang].summary,
    image: a.image,
    target: "projects/" + a.id,
    academic: !!a.prices,
  }));
  const rows = [...main, ...data.archive].filter(
    (a) => !academic || a.academic,
  );
  return `<div class="records" data-filter>${filters(
    o,
    rows.map((a) => a.category),
    true,
  )}
 <div class="entries">${rows
   .map(
     (a, i) => `<article id="${a.id}" data-record="${a.category}">
 <div class="thumbnail">${a.image ? pic(a.image) : ornament("wave")}</div><div class="record-copy">
 <span class="mono">${num(i)} &nbsp; / &nbsp; ${type(a.category)}</span>
 <h2>${x(a.title)}</h2><p>${x(a.description)}</p>${showArchiveFiles(o, a)}
 </div>${a.target ? link(a.target, l("Explore", "Ko‘rish")) : ""}</article>`,
   )
   .join("")}</div>${empty(o)}</div>`;
}
export function gallery(o) {
  const { data, type, link, l } = o;
  return `<div data-filter>${filters(
    o,
    data.gallery.map((a) => a.type),
  )}<div class="salon">${data.gallery.map((a) => `<article data-record="${a.type}">${plate(o, a.id)}${a.target ? link(a.target) : ""}</article>`).join("")}</div>${empty(o)}</div>`;
}
export function journal(o, preview = false) {
  const { l, site, date, x, url, lang, type, pic, link } = o;
  const list = [...site.journal]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, preview ? 3 : undefined);
  return `<div data-filter>${
    preview
      ? ""
      : filters(
          o,
          list.map((a) => a.category),
        )
  }<div class="papers">${list
    .map(
      (
        a,
      ) => `<a data-record="${a.category}" href="${url("journal/" + a.id)}">${a.image ? pic(a.image) : ornament("wave")}
 <div><span class="mono kicker">${type(a.category)} &nbsp; / &nbsp; ${readingTime(a, lang)} ${l("min read", "daq.")}</span><h2>${display(x(a.title))}</h2>
 <p>${x(a.body[lang][a.layout?.indexOf("p") >= 0 ? a.layout.indexOf("p") : 0])}</p>
 <div class="mono">${date(a.date)} ${icon("arrow")}</div></div></a>`,
    )
    .join("")}</div>${empty(o)}</div>`;
}
function baseExercise(l) {
  return `<div class="base-plot">
 <label class="knob"><span>${l("Try another rate", "Foizni o‘zgartiring")}</span><output for="rate">20%</output><input type="range" min="0" max="80" value="20" id="rate"></label>
 <div class="mini-bars">${[l("Start", "Avval"), l("After growth", "O‘sishdan so‘ng"), l("After decline", "Kamayishdan so‘ng")].map((s) => `<div><span>${s}</span><strong></strong><i></i></div>`).join("")}</div>
 <p role="status"></p></div>`;
}
export function publication(o, a) {
  const { x, l, lang, link, pic, date, type, site } = o;
  const next =
    site.journal[(site.journal.indexOf(a) + 1) % site.journal.length];
  return `<article class="wrap essay-page"><div class="case-line">${link("journal")}<span class="mono">${type(a.category)}</span></div>
 <h1>${display(x(a.title))}<b>.</b></h1>
 <div class="mono byline">${date(a.date)} &nbsp; · &nbsp; ${readingTime(a, lang)} ${l("min read", "daq.")}${a.assisted ? " &nbsp; · &nbsp; " + l("AI-assisted study note", "AI ko‘magidagi o‘quv qaydi") : ""}</div>
 ${a.image ? `<figure class="feature-art ${a.image.includes("histograms") ? "uncropped" : ""}">${pic(a.image, x(a.alt), false)}<figcaption class="mono">${x(a.caption || a.alt)}</figcaption></figure>` : ""}
 <div class="prose">${a.body[lang]
   .map((s, i) => {
     let role = a.layout?.[i] || "p";
     if (role === "h") return `<h2>${x(s)}</h2>`;
     if (role === "formula")
       return `<div class="formula" role="math">${x(s)}</div>`;
     if (role === "image") return plate(o, s);
     if (role === "cite") return `<blockquote>${x(s)}</blockquote>`;
     return `<p>${x(s)}</p>`;
   })
   .join("")}
 ${a.drawing ? illustration({ drawing: a.drawing, [lang]: { caption: a.diagramCaption[lang] } }, lang, o.e) : ""}
 ${a.widget === "base" ? baseExercise(l) : ""}
 ${a.target ? link(a.target, l("Try the example", "Misolni sinab ko‘rish")) : ""}
 ${a.references?.length ? `<h2>${l("References", "Manbalar")}</h2><ol>${a.references.map(([s, k]) => `<li>${link(k, x(s))}</li>`).join("")}</ol>` : ""}
 </div>${next !== a ? link("journal/" + next.id, l("Read next · ", "Keyingi qayd · ") + x(next.title), "next-read") : ""}</article>`;
}
function bookArt(i) {
  return `<svg viewBox="0 0 180 140" aria-hidden="true" fill="none" stroke="currentColor">${sequence(
    18,
    (k) =>
      [
        `<circle cx="90" cy="70" r="${k * 3 + 3}"/>`,
        `<path d="M0 ${120 - k * 4} Q85 ${k * 3 - 40} 180 ${80 + k * 3}"/>`,
        `<path d="M${k * 5} 135V${135 - k * 7}H${180 - k * 5}V135"/>`,
        `<path d="M${10 + k * 4} 140V${10 + k * 2}L${170 - k * 4} ${55 - k * 2}V140"/>`,
        `<ellipse cx="90" cy="70" rx="60" ry="25" transform="rotate(${k * 10} 90 70)"/>`,
        `<rect x="36" y="16" width="108" height="108" transform="rotate(${k * 3} 90 70)"/>`,
        `<path d="M0 ${k * 7}L55 ${(k * 11) % 130}L127 ${140 - k * 6}L180 ${k * 7}"/>`,
      ][i % 7],
  )}</svg>`;
}
export function reading(o) {
  const { data, l, x, lang, pic } = o;
  return `<div class="shelf" aria-label="${l("Books", "Kitoblar")}">${data.books.map((a, i) => `<a href="#${a.id}" class="book b${i % 7}"><small class="mono">SK &nbsp;/&nbsp; ${num(i)}</small><strong>${x(a.title)}</strong>${bookArt(i)}<span>${x(a.author)}</span></a>`).join("")}</div>
 <div class="reading-notes"><div><h2>${display(l("Reading notes", "Mutolaa qaydlari"))}</h2>${pic("desk")}<span class="mono">${l("Concept image", "Konseptual tasvir")}</span></div>
 <div>${data.books
   .map(
     (
       a,
       i,
     ) => `<details id="${a.id}" ${!i ? "open" : ""}><summary><span class="mono">${num(i)} / ${x(a.topic)}${a.reading ? " · " + x(a.reading) : ""}</span>${x(a.title)}</summary>
 <p>${x(a.author)}</p><p class="book-question">${x(a.question)}</p>
 ${(a.ideas || []).map((idea) => `<p>${x(idea)}</p>`).join("")}
 ${a.reflection?.[lang] ? `<p>${x(a.reflection)}</p>` : ""}</details>`,
   )
   .join("")}</div></div>`;
}
