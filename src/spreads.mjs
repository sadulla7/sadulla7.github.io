import { icon } from "./icons.mjs";
const number = (i) => String(i + 1).padStart(2, "0");
function split(s) {
  const parts = s.split(" ");
  return `${parts.slice(0, -1).join(" ")} <em>${parts.at(-1)}</em>`;
}
export function work({ t, lang, home, items, e }) {
  return `<section class="wrap block work" id="projects">
 <div class="section-title"><h2>${split(t.selected)}<sup> (${String(items.length).padStart(2, "0")})</sup></h2>
 <div class="switcher">${["gallery", "list"].map((k, i) => `<button aria-label="${t[k]}" title="${t[k]}" aria-pressed="${!i}" data-view="${k}">${icon(k)}<span>${t[k]}</span></button>`).join("")}</div>
 </div>
 <div class="projects">${items
   .map(
     (
       { id, image, [lang]: p },
       i,
     ) => `<a class="project spread" href="${home}projects/${id}/">
 <div class="cover" style="view-transition-name:cover-${id}"><img width="1440" height="810" alt="${e(p.alt)}" src="/${image}" loading="lazy">
 <div class="crop" aria-hidden="true"></div></div>
 <div class="project-info"><div class="project-meta mono"><span>${number(i)}</span>${e(p.tag)}</div>
 <h3>${e(p.title)}</h3>
 <p>${e(p.synopsis || p.summary)}</p><span class="credit">${e(p.credit)}</span>
 <div class="read">${t.readCase} ${icon("upRight")}</div></div>
 </a>`,
   )
   .join("")}</div></section>`;
}
export function about({ t, lang, e, items, home, site }) {
  const [quote, lead, ...paras] = site.about[lang];
  const img = site.portrait || site.aboutImage;
  return `<div class="wash"><section class="wrap block bio" id="about">
 <div class="about-img spread">${
   img
     ? `<figure><img class="${site.portrait ? "portrait" : "corridor"}" width="960" height="1200" alt="${e(site.portrait ? site.name : t.rail)}" src="/${img}" loading="lazy">
 <figcaption class="mono">${site.portrait ? e(site.name) : t.caption}</figcaption></figure>`
     : ""
 }</div>
 <div class="essay"><h2 class="kicker mono">${t.first}</h2>
 <p class="quote">${e(quote)}</p>
 <p>${e(lead)}</p>
 ${items.some((a) => a.id === site.feature) ? `<a class="feature" href="${home}projects/${site.feature}/#results">${t.experiment} ${icon("upRight")}</a>` : ""}
 ${paras.map((v) => `<p>${e(v)}</p>`).join("")}
 ${site.resume ? `<a class="pill" download href="/${site.resume}">${t.resume} ${icon("down")}</a>` : ""}
 </div></section></div>`;
}
function sketch(i) {
  const range = (n) => Array.from({ length: n }, (_, k) => k);
  const shapes = [
    range(5)
      .map(
        (k) =>
          `<path transform="translate(0 ${-k * 8})" d="M7 56 43 38 79 56 43 74Z" stroke="${k === 4 ? "var(--hot)" : "currentColor"}" fill="var(--paper)"/>`,
      )
      .join(""),
    range(12)
      .map(
        (k) =>
          `<path d="M15 15h55v52H15Z" transform="rotate(${k * 4} 42 41)" stroke="${k === 11 ? "var(--hot)" : "currentColor"}"/>`,
      )
      .join(""),
    range(10)
      .map(
        (k) =>
          `<ellipse cx="42" cy="41" rx="${6 + k * 3.3}" ry="35" transform="rotate(${k * 12} 42 41)" stroke="${k === 0 ? "var(--hot)" : "currentColor"}"/>`,
      )
      .join(""),
    range(8)
      .map(
        (k) =>
          `<path d="M3 ${30 + k * 6}Q20 ${4 + k * 5} 38 ${28 + k * 5}T81 ${12 + k * 5}" stroke="${k === 2 ? "var(--hot)" : "currentColor"}"/>`,
      )
      .join(""),
  ];
  return `<svg class="sketch" viewBox="0 0 84 84" stroke-width="1.2" fill="none" aria-hidden="true">${shapes[i % 4]}</svg>`;
}
export function skills({ t, site, lang, e }) {
  return `<section class="wrap block skills" id="skills"><div class="split-head"><h2>${split(t.skills)}</h2><p>${t.skillsNote}</p></div>
 <div class="areas">${site.skills.map((group, i) => `<section class="spread">${sketch(i)}<h3>${e(group.label[lang])}</h3><ul>${group[lang].map((x) => `<li>${e(x)}</li>`).join("")}</ul></section>`).join("")}</div></section>`;
}
export function timeline({ t, site, home, lang, e, items }) {
  const entries = [
    ...site.education.map((a) => ({ ...a, type: t.education })),
    ...site.journey.map((a) => ({ ...a, type: a.kind?.[lang] || t.milestone })),
  ].sort((a, b) => a.year.localeCompare(b.year));
  return `<section id="journey" class="wrap block route">
 <div><h2>${split(t.path)}</h2><p>${t.journeyIntro}</p></div>
 <ol class="road" id="education">${entries
   .map((a, i) => {
     const href = items.some((x) => x.id === a.project)
       ? home + "projects/" + a.project + "/"
       : a.link;
     return `<li><details ${!i ? "open" : ""}><summary><span class="mono">${e(a.year)} &nbsp; / &nbsp; ${e(a.type)}</span><span>${e(a.title[lang])}</span></summary>
 <p>${e(a.body[lang])}</p>${href ? `<a href="${href}">${a.project ? t.seeAlso : t.open} ${icon("upRight")}</a>` : ""}</details></li>`;
   })
   .join("")}</ol></section>`;
}
