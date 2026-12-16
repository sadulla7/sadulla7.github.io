import { icon } from "./icons.mjs";
export function globe({ site, t, lang, e }) {
  const pins = site.places.map(([x, y, en, uz, ...attrs]) => [
    x,
    y,
    lang === "en" ? en : uz,
    ...attrs,
  ]);
  return `<figure class="atlas" data-origin="${e(t.origin)}" data-places="${e(JSON.stringify(pins))}">
 <div class="sphere">
 <img class="poster" src="/assets/images/globe.webp" alt="${e(t.globe)}" width="816" height="732">
 <img class="heightmap" alt="" hidden src="/assets/images/relief.webp" fetchpriority="high">
 <canvas tabindex="0" role="img" width="680" height="610" aria-label="${e(t.globe)}"></canvas>
 ${pins
   .slice(1)
   .map(
     (p, i) =>
       `<button hidden data-place="${i}" aria-label="${e(t.from)} ${e(p[2])}" aria-pressed="false"></button>`,
   )
   .join("")}
 <div class="flight-note mono" role="status" hidden>${e(t.origin)} ${icon("arrow")} <strong></strong><span></span></div></div>
 <figcaption><details class="pin-list"><summary class="mono" title="${t.hint}">${lang === "en" ? "Illustrative routes" : "Shartli yo‘llar"}</summary><div>${pins
   .slice(1)
   .map(
     (p, i) =>
       `<button type="button" disabled data-city="${i}">${e(p[2])}</button>`,
   )
   .join("")}</div></details><div class="globe-tools">
 <button data-rotate="ArrowLeft" aria-label="${t.left}" title="${t.left}">${icon("arrow")}</button>
 <button data-rotate="ArrowRight" aria-label="${t.right}" title="${t.right}">${icon("arrow")}</button>
 <button data-layer aria-pressed="true" title="${t.layer}" aria-label="${t.layer}">${icon("moon")}${icon("sun")}</button>
 <button data-rotate="Home" title="${t.reset}" aria-label="${t.reset}">${icon("reset")}</button>
 <button data-motion data-start="${t.start}" data-stop="${t.stop}" aria-label="${t.stop}">${icon("pause")}${icon("play")}</button>
 </div></figcaption>
 </figure>`;
}
