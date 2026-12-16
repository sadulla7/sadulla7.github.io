import { bridge, horizon, observation } from "./transit.mjs";
import { study, studyLinks } from "./studies.mjs";
import { icon } from "./icons.mjs";
import { work, skills, timeline } from "./spreads.mjs";
import { archive, gallery, journal, reading } from "./collections.mjs";
import {
  display,
  num,
  sequence,
  ornament,
  directory,
  filters,
  empty,
} from "./parts.mjs";
import { knowledge, laboratory } from "./laboratory.mjs";
export function navigation(o) {
  const { home, alt, t, lang, title, url, chapterId, l, site } = o;
  const idx = title("atlas");
  const items = site.nav
    .map(
      (id) =>
        `<a href="${url(id)}" ${id === chapterId ? 'aria-current="page"' : ""}>${{ work: l("Work", "Ishlar"), lab: l("Lab", "Tajriba"), about: t.about, contact: l("Contact", "Aloqa"), journal: l("Journal", "Jurnal") }[id] || title(id)}</a>`,
    )
    .join("");
  return `<nav id="navigation" aria-label="${t.menu}">${items}</nav>
 <div class="actions"><div class="langs">${["en", "uz"].map((k) => (k === lang ? `<span>${k}</span>` : `<a data-switch href="${alt}" hreflang="${k}" aria-label="${k.toUpperCase()} · ${t.lang}">${k}</a>`)).join("<i>/</i>")}</div>
 <a class="pill atlas-key" href="${url("atlas")}" data-directory>${l("Atlas index", "Mundarija")}<svg aria-hidden="true" viewBox="0 0 16 16">${sequence(9, (i) => `<rect x="${(i % 3) * 6}" y="${Math.floor(i / 3) * 6}" width="3.6" height="3.6" fill="currentColor"/>`)}</svg></a></div>`;
}
export function dialogs(o) {
  const { link, t, l, title } = o;
  const closer = `<button data-dismiss aria-label="${t.close}">${icon("close")}</button>`;
  return `<dialog id="contents" aria-label="${title("atlas")}"><div class="dialog-head"><div class="mono kicker">SK. Atlas &nbsp; / &nbsp; Vol. III</div>${closer}</div><div class="directory-title">${display(title("atlas"))}</div>${directory(o)}
 <div class="foot-search">${link("atlas", l("Search the full collection", "Butun to‘plamdan qidirish"))}<span class="mono">Ctrl / ⌘ + K</span></div></dialog>
 <dialog class="zoom" aria-label="${t.gallery}">${closer}<figure></figure></dialog>`;
}
export function front(o) {
  const { l, link, pic, title, x, data, url, site } = o;
  return `${bridge(o)}${work(o)}<div class="wrap more-row">${link("work")}${link("archive")}${link("academic")}</div>
 ${observation(o)}${study(o, data.studies[0], true)}${horizon(o)}
 ${site.journal.length ? `<section class="wrap block news"><div class="section-title"><h2>${display(title("journal"))}</h2>${link("journal", l("All notes", "Barcha qaydlar"))}</div>${journal(o, true)}</section>` : ""}`;
}
function narrative(o, key) {
  const { data, x, link, pic, l, title } = o;
  const hero =
    key === "story"
      ? o.site.portrait || o.site.aboutImage || "corridor"
      : key === "now"
        ? "desk"
        : "port";
  return `<div class="storyflow"><figure>${pic(hero, "", false)}<figcaption class="mono">${key === "story" && o.site.portrait ? o.site.name : l("AI concept image", "AI konseptual tasviri")}</figcaption></figure><div>${data.goals[key].map((a, i) => `<section><span class="mono kicker">${num(i)}</span><h2>${display(x(a.title))}</h2><p>${x(a.body)}</p>${a.target ? link(a.target) : ""}</section>`).join("")}</div></div>
 ${key === "story" ? skills(o) : ""}`;
}
function beyond(o) {
  const { data, x, pic, l } = o;
  return `<div class="interests">${data.interests
    .map(
      (a, i) => `<section>
 <div class="vignette">${["wave", "arch", "circuit", "chess"].includes(a.visual) ? ornament(a.visual) : pic(a.visual)}</div>
 <span class="mono">${num(i)} &nbsp; / &nbsp; ${l("Personal interest", "Qiziqish")}</span>
 <h2>${display(x(a.title))}</h2><p>${x(a.body)}</p></section>`,
    )
    .join("")}</div>`;
}
function education(o) {
  const { site, x, l, lang, link, published } = o;
  return `<div class="schools">${site.education.map((a, i) => `<section><div><span class="mono kicker">${x(a.year || l("Learning", "Ta’lim"))}</span><h2>${x(a.title)}</h2></div><div><p>${x(a.body)}</p><ul>${(a.subjects?.[lang] || []).map((s) => `<li>${x(s)}</li>`).join("")}</ul>${link(i ? "archive" : "academic")}</div></section>`).join("")}</div>
 ${published("credentials") ? link("credentials") : ""}`;
}
function cv(o) {
  const { site, x, items, link, t, lang, l, url, published } = o;
  let section = (title, content) =>
    `<section><h2>${title}</h2><div>${content}</div></section>`;
  return `<article class="vita"><div><h2>${display(site.name)}</h2><p>${x(site.intro)}</p>
 <div class="rowlinks">${Object.entries(site.profiles)
   .map(([k, v]) => link(v, k))
   .join(
     "",
   )}${site.resume ? `<a class="inklink" download href="/${site.resume}">${t.resume} ${icon("down")}</a>` : ""}
 <button data-print class="inklink">${l("Print", "Chop etish")}</button></div></div>
 ${section(t.education, site.education.map((a) => `<h3>${x(a.title)}${a.year ? " · " + x(a.year) : ""}</h3><p>${x(a.body)}</p>`).join(""))}
 ${section(t.selected, items.map((a) => `<h3>${link("projects/" + a.id)}</h3><p>${x(a[lang].role)} · ${x(a[lang].credit)}</p>`).join(""))}
 ${section(t.skills, site.skills.map((a) => `<h3>${x(a.label)}</h3><p>${x(a[lang].join(" · "))}</p>`).join(""))}${published("credentials") ? link("credentials") : ""}</article>`;
}
function pathPage(o) {
  const { site, x, l } = o;
  const steps = [...site.education, ...site.journey].sort((a, b) =>
    a.year.localeCompare(b.year),
  );
  return `<div class="travel-scroll"><div class="voyage" style="--stations:${steps.length}"><svg viewBox="0 0 900 228" aria-hidden="true"><g fill="none">${sequence(16, (i) => `<path d="M0 ${80 + i * 7} C185 ${-103 + i * 12} 418 ${340 - i * 11} 620 ${98 + i * 4} S840 ${65 + i * 3} 900 ${120 + i * 5}" stroke="${i === 8 ? "#ff5124" : "#ffffff4a"}" stroke-width="${i === 8 ? 3 : 0.7}"/>`)}</g></svg>
 ${steps.map((a, i) => `<a data-station="${i}" href="#stop-${i}" style="left:${9 + (i * 82) / Math.max(1, steps.length - 1)}%" aria-label="${num(i)} · ${x(a.title)}">${num(i)}</a>`).join("")}</div></div>
 ${timeline(o)
   .replace(
     '<section id="journey" class="wrap block route">',
     '<section class="block route">',
   )
   .replace(
     /<details /g,
     (() => {
       let i = 0;
       return () => `<details id="stop-${i++}" `;
     })(),
   )}`;
}
export function chapter(o, a) {
  const { x, data, l, link, title, site, date, chapterId: k, published } = o;
  const fn = {
    work: () =>
      `<div data-filter>${filters(
        o,
        o.items.map((a) => a.category),
      )}${work(o).replace('class="wrap block work"', 'class="work all-work"')}${empty(o)}</div>`,
    profile: () =>
      `<div class="fast"><div class="profile-rail"><h2>${display(x(site.name))}<b>.</b></h2><p>${x(site.intro)}</p><div class="rowlinks">${Object.entries(
        site.profiles,
      )
        .map(([k, v]) => link(v, k))
        .join(
          "",
        )}</div>${link("resume", l("Open résumé", "Rezyumeni ko‘rish"))}</div><div><h2 class="mono kicker">${o.t.selected}</h2>${o.items.map((a) => `<section><h3>${link("projects/" + a.id)}</h3><span class="mono">${x(a[o.lang].credit)}</span><p>${x(a[o.lang].synopsis || a[o.lang].summary)}</p>${a.evidence ? link("projects/" + a.id + "#" + a.evidence, l("View evidence", "Dalilni ko‘rish")) : ""}</section>`).join("")}<h2 class="mono kicker">${o.t.education}</h2>${site.education.map((a) => `<section><h3>${x(a.title)}</h3><p>${x(a.body)}</p></section>`).join("")}</div></div>${skills(o)}`,
    contact: () =>
      `<div class="contact-page"><div>${Object.entries(site.profiles)
        .map(([k, v]) => link(v, k, "ch-link"))
        .join("")}</div>${ornament("wave")}</div>`,
    archive: () => archive(o),
    academic: () => archive(o, true),
    lab: () => studyLinks(o) + laboratory(o),
    knowledge: () => knowledge(o),
    journal: () => journal(o),
    reading: () => reading(o),
    education: () => education(o),
    credentials: () =>
      site.certificates
        .map((c) => link(c.url, x(c.title) + " · " + x(c.date), "ch-link"))
        .join(""),
    about: () => narrative(o, "story"),
    now: () => narrative(o, "now"),
    horizons: () => narrative(o, "horizons"),
    resume: () => cv(o),
    journey: () => pathPage(o),
    beyond: () => beyond(o),
    gallery: () => gallery(o),
    atlas: () => directory(o, true),
  };
  const head = `<div class="page-top"><div class="volume-id mono">${link("atlas", "SK. Atlas &nbsp;/&nbsp; Vol. III")}<span>${k === "now" ? date(site.updated) : l("Chapter", "Bob") + " &nbsp; " + num(data.chapters.indexOf(a))}</span></div>
 <div class="page-title"><h1>${display(title(k))}<b>.</b></h1><p>${x(a.deck)}</p></div></div>`;
  return `<div class="wrap chapter ch-${k}">${head}${fn[k]()}<div class="after"><div class="mono kicker">${l("Continue exploring", "Davom eting")}</div>${a.more
    .filter(published)
    .map((id) => link(id, title(id), "ch-link"))
    .join("")}</div></div>`;
}
