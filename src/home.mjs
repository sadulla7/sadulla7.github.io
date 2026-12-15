import { icon, mark } from "./icons.mjs";
export function globe(t) {
  const rotate = (key, label, symbol) =>
    `<button data-rotate="${key}" title="${label}" aria-label="${label}">${icon(symbol)}</button>`;
  return `<figure class="atlas" data-origin="${t.origin}">
 <div class="sphere"><img src="/assets/images/globe.webp" alt="${t.globe}" fetchpriority="high" width="816" height="732">
 <canvas tabindex="0" role="img" width="680" height="610" aria-label="${t.globe}"></canvas></div>
 <figcaption><span class="mono">${icon("drag")} ${t.drag}</span><div class="globe-tools">
 ${rotate("ArrowLeft", t.left, "arrow")}${rotate("Home", t.reset, "reset")}${rotate("ArrowRight", t.right, "arrow")}
 <button data-motion data-start="${t.start}" data-stop="${t.stop}" aria-label="${t.stop}">${icon("pause")}${icon("play")}</button>
 </div></figcaption></figure>`;
}
export function header({ t, lang, home, alt, site, nav, isHome, current }) {
  return `<a class="skip" href="#main">${t.skip}</a>
 <header><div class="wrap mast ${nav.length > 4 ? "extended" : ""}">
 <a href="${home}" class="logo" aria-label="${site.name} · ${t.home}">${mark}</a>
 <nav id="navigation" aria-label="${t.menu}">${nav.map((k) => `<a data-section="${k}" href="${isHome ? "" : home}#${k}" ${k === current ? 'aria-current="location"' : ""}>${t[k]}</a>`).join("")}<a class="small-only" href="#contact">${t.contact} ${icon("upRight")}</a></nav>
 <div class="actions"><div class="langs">${["en", "uz"].map((l) => (l === lang ? `<span>${l}</span>` : `<a data-switch href="${alt}" hreflang="${l}" aria-label="${l.toUpperCase()} · ${t.lang}">${l}</a>`)).join("<i>/</i>")}</div>
 <a class="pill connect" href="#contact">${t.contact} ${icon("upRight")}</a>
 <button class="mobile-toggle" aria-label="${t.menu}" data-open="${t.menu}" data-close="${t.close}" aria-expanded="false" aria-controls="navigation">${icon("menu")}${icon("close")}</button></div></div></header>`;
}
const profiles = (site, named = false) =>
  Object.entries(site.profiles)
    .map(
      ([name, url]) =>
        `<a href="${url}" rel="noreferrer" aria-label="${name}" title="${name}">${icon(name)}${named ? name + icon("upRight") : ""}</a>`,
    )
    .join("");
export function footer({ t, site, home, isHome }) {
  return `<footer id="contact"><div class="wrap">
 <div class="footmain"><div><h2>${t.letstalk}<b>.</b></h2><p>${t.contactText}</p></div>
 <div class="networks">${profiles(site, true)}</div></div>
 <div class="under mono"><a href="${home}" aria-label="${site.name}">${mark}</a><span>© ${new Date().getUTCFullYear()} ${site.name}</span><a href="${isHome ? "#home" : "#top"}">${t.top} ${icon("down")}</a></div></div></footer>`;
}
function heading(title, action = "") {
  return `<div class="section-title"><h2>${title}<b>.</b></h2>${action}</div>`;
}
export function landing({ site, t, lang, home, items, e }) {
  const names = site.name.split(" ");
  const projectList = items
    .map(
      (
        { id, image, [lang]: p },
        i,
      ) => `<a class="project" href="${home}projects/${id}/">
 <div class="cover"><img src="/${image}" width="1440" height="810" alt="${e(p.alt)}" loading="lazy" decoding="auto"><span class="index mono">${String(i + 1).padStart(2, "0")}</span><span class="pill peek">${t.readCase} ${icon("upRight")}</span></div>
 <div class="project-info"><div><div class="mono">${e(p.tag)}</div><h3>${e(p.title)}</h3></div>${icon("upRight")}</div><p>${e(p.credit)}</p></a>`,
    )
    .join("");
  const entries = [
    ...site.education.map((a) => ({ ...a, kind: t.education })),
    ...site.journey.map((a) => ({ ...a, kind: t.milestone })),
  ].sort((a, b) => b.year.localeCompare(a.year));
  const extras = ["certificates", "journal"]
    .map((k) =>
      site[k].length
        ? `<section class="wrap block" id="${k}">${heading(t[k])}${site[k].map((a) => `<a class="entry" href="${k === "journal" ? home + "journal/" + a.id + "/" : a.url}"><span class="mono">${e(a.date)}</span>${e(a.title[lang])} ${icon("upRight")}</a>`).join("")}</section>`
        : "",
    )
    .join("");
  return `<section id="home" class="hero"><div class="wrap stage">
 <div class="intro"><div class="location mono">${icon("location")} ${t.location}<time hidden></time></div>
 <h1>${e(names.shift())}<br>${e(names.join(" "))}<b>.</b></h1>
 <p>${e(site.intro[lang])}</p>
 <div class="calls"><a class="pill" href="#projects">${t.explore} ${icon("down")}</a>${profiles(site)}</div></div>
 ${globe(t)}
 <a href="#projects" class="scroll mono">${icon("down")} ${t.scroll}</a></div></section>
 <section class="wrap block work" id="projects">${heading(t.selected, `<div class="switcher">${["gallery", "list"].map((k, i) => `<button aria-label="${t[k]}" title="${t[k]}" aria-pressed="${!i}" data-view="${k}">${icon(k)}</button>`).join("")}</div>`)}
 <div class="projects">${projectList}</div></section>
 <div class="wash"><section class="wrap block duo" id="about"><div>${heading(t.aboutMe)}
 ${site.portrait ? `<img class="portrait" src="/${site.portrait}" loading="lazy" alt="${t.portrait} · ${site.name}">` : ""}
 ${site.resume ? `<a class="pill" download href="/${site.resume}">${t.resume} ${icon("down")}</a>` : ""}</div>
 <div class="bio">${site.about[lang].map((v) => `<p>${e(v)}</p>`).join("")}${items.some((a) => a.id === site.feature) ? `<a class="feature" href="${home}projects/${site.feature}/#results">${t.experiment} ${icon("upRight")}</a>` : ""}</div></section>
 <section class="wrap duo skills" id="skills"><h2>${t.skills}</h2>
 <div>${site.skills.map((s, i) => `<div><h3 class="mono">${i ? t.learning : t.practiced}</h3><ul>${s[lang].map((k) => `<li>${e(k)}</li>`).join("")}</ul></div>`).join("")}</div></section></div>
 <section id="journey" class="wrap block duo">${heading(t.path)}
 <ol class="road" id="education">${entries.map((a, i) => `<li><details ${i === 0 ? "open" : ""}><summary><span class="mono">${e(a.year)} &nbsp; / &nbsp; ${e(a.kind)}</span><span>${e(a.title[lang])}</span></summary><p>${e(a.body[lang])}</p>${a.link ? `<a href="${a.link}">${t.explore} ${icon("upRight")}</a>` : ""}</details></li>`).join("")}</ol></section>${extras}`;
}
