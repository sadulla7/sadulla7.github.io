import { icon, mark } from "./icons.mjs";
import { globe } from "./atlas.mjs";
import { work, about, skills, timeline } from "./spreads.mjs";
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
  return `<footer id="contact"><div class="endmark" aria-hidden="true"><svg viewBox="0 0 1000 420" fill="none"><g transform="rotate(-19 520 270)">${Array.from({ length: 26 }, (_, i) => `<ellipse cx="480" cy="${220 + i * 7}" rx="${515 - i * 3}" ry="${149 + i * 1.9}" stroke="${i === 9 ? "#ff5428" : "#ffffff36"}" stroke-width="${i === 9 ? 1.25 : 0.65}"/>`).join("")}<circle cx="968" cy="283" r="5" fill="#ff5428"/></g></svg></div><div class="wrap">
 <div class="foot-label mono"><span class="kicker">${t.contactLabel}</span><span>${t.location} &nbsp; · &nbsp; 41°18′N 69°14′E</span></div>
 <div class="footmain"><div><h2>${t.letstalk.includes(" ") ? t.letstalk.split(" ")[0] + " <em>" + t.letstalk.split(" ").slice(1).join(" ") + "</em>" : "<em>" + t.letstalk + "</em>"}<b>.</b></h2><p>${t.contactText}</p></div>
 <div class="networks">${profiles(site, true)}</div></div>
 <div class="under mono"><a href="${home}" aria-label="${site.name}">${mark}</a><span>© ${new Date().getUTCFullYear()} ${site.name}</span><a href="${isHome ? "#home" : "#top"}">${t.top} ${icon("down")}</a></div></div></footer>`;
}
function heading(title, action = "") {
  return `<div class="section-title"><h2>${title}<b>.</b></h2>${action}</div>`;
}
export function landing(context) {
  const { site, t, lang, home, items, e } = context;
  const names = site.name.split(" ");
  const extras = ["certificates", "journal"]
    .map((k) =>
      site[k].length
        ? `<section class="wrap block" id="${k}">${heading(t[k])}${site[k].map((a) => `<a class="entry" href="${k === "journal" ? home + "journal/" + a.id + "/" : a.url}"><span class="mono">${e(a.date)}</span>${e(a.title[lang])} ${icon("upRight")}</a>`).join("")}</section>`
        : "",
    )
    .join("");
  return `<section id="home" class="hero"><div class="wrap stage">
 <div class="intro"><div class="location mono"><i class="signal"></i>${t.location}<time hidden></time></div>
 <h1>${e(names.shift())}<br><em>${e(names.join(" "))}<b>.</b></em></h1>
 <p>${e(site.intro[lang])}</p>
 <div class="calls"><a class="pill" href="#projects">${t.explore} ${icon("down")}</a>${profiles(site)}</div></div>
 ${globe(context)}
 <a href="#projects" class="scroll mono">${icon("down")} ${t.scroll}</a></div></section>
${work(context)}${about(context)}${skills(context)}${timeline(context)}${extras}`;
}
