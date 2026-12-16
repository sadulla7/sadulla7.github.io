import { num, sequence } from "./parts.mjs";
import { icon } from "./icons.mjs";
const locations = [
  [47, 64],
  [129, 172],
  [211, 92],
  [293, 190],
  [375, 130],
  [457, 69],
];
export function knowledge(o) {
  const { x, l, data, link, title } = o;
  const nodes = data.knowledge;
  return `<details class="subject-list"><summary>${l("Browse fields as a list", "Fanlar ro‘yxatini ochish")}</summary><div data-filter><div class="finder"><input type="search" aria-label="${l("Search fields", "Fanlarni izlash")}" placeholder="${l("Search fields", "Fanlarni izlash")}"></div>${nodes.map((a) => `<a data-record data-neighbour href="#${a.id}">${x(a.full || a.title)}</a>`).join("")}<p data-none hidden role="status">${l("No matches", "Natija yo‘q")}</p></div></details><div class="network"><div class="constellation">
 <svg viewBox="0 0 600 600" fill="none" aria-hidden="true"><g stroke="#aaa799" stroke-width="0.7">
 ${sequence(6, (i) => `<circle cx="300" cy="300" r="${70 + i * 43}" stroke-dasharray="${i % 2 ? "1 5" : "2 2"}"/>`)}
 ${sequence(120, (i) => `<path transform="rotate(${i * 3} 300 300)" d="M300 20v${i % 5 ? 5 : 12}"/>`)}</g><g class="ties"></g></svg>
 ${nodes.map((a, i) => `<a data-field="${a.id}" data-links="${a.links.join(" ")}" href="#${a.id}" style="--x:${50 + 38 * Math.sin((2 * Math.PI * i) / nodes.length)}%;--y:${50 - 38 * Math.cos((2 * Math.PI * i) / nodes.length)}%"><span></span>${x(a.title)}</a>`).join("")}
 <div class="nucleus" aria-hidden="true"><div></div></div></div>
 <div class="questions">${nodes
   .map(
     (
       a,
       i,
     ) => `<section id="${a.id}" class="field-note"><span class="mono kicker">${num(i)} · ${l("Learning interest", "O‘rganish yo‘nalishi")}</span><h2>${x(a.full || a.title)}</h2><p>${x(a.question)}</p>
 ${a.target ? link(a.target, l("Explore an example", "Misolni ko‘rish")) : ""}
 <h3 class="mono">${l("Connected fields", "Bog‘liq fanlar")}</h3>
 <div>${nodes
   .filter((b) => a.links.includes(b.id) || b.links.includes(a.id))
   .map((n) => `<a data-neighbour href="#${n.id}">${x(n.title)}</a>`)
   .join("")}</div></section>`,
   )
   .join("")}</div></div>`;
}
const range = (label, key, min, max, v) =>
  `<label class="knob"><span>${label}</span><output for="${key}">${v}</output><input type="range" id="${key}" min="${min}" max="${max}" value="${v}"></label>`;
function bench(o, a) {
  const { l } = o;
  if (a.model === "picking")
    return `<div class="rackpad"><svg viewBox="0 0 504 264" data-route aria-hidden="true">
 <defs><pattern id="racks" width="27" height="22" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="25" height="20" fill="#454542" stroke="#999a91" stroke-width=".6"/></pattern></defs>
 <g fill="url(#racks)">${sequence(5, (i) => `<rect x="${61 + 82 * i}" y="44" width="54" height="176"/>`)}</g>
 <path d="M47 24H457V240H47Z ${sequence(4, (i) => `M${129 + i * 82} 24v216 `)}" stroke="#eeece370" stroke-dasharray="3 4" fill="none"/>
 <path class="route-ink" fill="none" stroke="#ff5529" stroke-width="4" stroke-linejoin="round"/>
 <rect x="40" y="233" width="14" height="14" fill="white"/><text x="63" y="253" font-size="12" fill="white">${l("Dock", "Start")}</text></svg>
 ${locations.map(([u, v], i) => `<button type="button" data-pick="${i}" style="left:${u / 5.04}%;top:${v / 2.64}%" aria-pressed="false">${String.fromCharCode(65 + i)}</button>`).join("")}</div>`;
  return `<svg class="labplot" viewBox="0 0 504 280" aria-hidden="true"></svg>`;
}
function controls(o, a) {
  const { l } = o;
  if (a.model === "picking")
    return `<div class="comparison"><button data-path="chosen" aria-pressed="true">${l("Your order", "Siz tanlagan tartib")} <span></span></button><button data-path="best" aria-pressed="false">${l("Shortest", "Eng qisqa")} <span></span></button></div><button type="button" data-clear>${l("Clear stops", "Nuqtalarni tozalash")}</button>`;
  if (a.model === "stock")
    return (
      range(l("Delivery days", "Yetkazish muddati (kun)"), "delay", 1, 7, 3) +
      range(l("Reorder at", "Buyurtma chegarasi"), "limit", 0, 65, 18) +
      range(l("Order size", "Buyurtma hajmi"), "lot", 10, 70, 32)
    );
  return (
    range(l("Price", "Narx"), "priceLevel", 5, 40, 25) +
    range(l("Demand shift", "Talab siljishi"), "shift", -20, 30, 0)
  );
}
export function laboratory(o) {
  const { l, x, data, link } = o;
  return `<div class="lab-tabs">${data.experiments.map((a, i) => `<a href="#${a.id}" data-experiment><span class="mono">${num(i)}</span> ${x(a.title)}</a>`).join("")}</div>
 <noscript>${l("Enable JavaScript to run these calculations.", "Hisoblash uchun JavaScriptni yoqing.")}</noscript>
 ${data.experiments
   .map(
     (
       a,
       i,
     ) => `<section id="${a.id}" class="experiment" data-model="${a.model}"><div class="lab-ink"><div class="mono kicker">${l("Simulation", "Simulyatsiya")} &nbsp; / &nbsp; ${num(i)}</div>${bench(o, a)}<div class="measure" role="status"></div></div>
 <div class="lab-copy"><h2>${x(a.title)}</h2><p>${x(a.intro)}</p><div class="controls">${controls(o, a)}</div><button data-reset>↺ &nbsp; ${l("Reset", "Tiklash")}</button></div>
 <details><summary>${l("Model and assumptions", "Model va farazlar")}</summary><p>${x(a.method)}</p><p data-values></p>${link(a.target)}</details></section>`,
   )
   .join("")}`;
}
