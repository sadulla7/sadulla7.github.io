import { sequence, display } from "./parts.mjs";
import { icon } from "./icons.mjs";

// Axonometric modules on a 2:1 grid, drawn for this plate.
function crate(x, y, w, d, h, hot = false) {
  const front = hot ? "#fa4a22" : "#bbbcb4",
    side = hot ? "#b92e0a" : "#64665e",
    top = hot ? "#ff855e" : "#faf9f2";
  return `<g transform="translate(${x} ${y})" stroke="#242521" stroke-width=".9" stroke-linejoin="round"><path d="M0 0l${w} ${w / 2}v-${h}l-${w} -${w / 2}z" fill="${front}"/><path d="M${w} ${w / 2}l${d} -${d / 2}v-${h}l-${d} ${d / 2}z" fill="${side}"/><path d="M0 -${h}l${w} ${w / 2} ${d} -${d / 2} -${w} -${w / 2}z" fill="${top}"/>${sequence(Math.floor(w / 5) - 1, (i) => `<path d="M${5 + i * 5} ${(5 + i * 5) / 2 - 2}v-${h - 4}" opacity=".5"/>`)}</g>`;
}
function stack(x, y, n, spot = -1) {
  return sequence(n, (i) => crate(x, y - i * 21, 39, 20, 20, i === spot));
}
function plate(l) {
  const points = [
    [62, 222],
    [284, 201],
    [528, 252],
    [667, 163],
  ];
  return `<svg class="diagram" viewBox="0 0 730 408" aria-hidden="true">
 <defs><pattern patternUnits="userSpaceOnUse" id="crossgrid" width="60" height="30"><path d="M0 0L60 30M60 0L0 30" fill="none" stroke="#232421" stroke-width=".65" opacity=".23"/></pattern>
 <radialGradient id="gridfade"><stop offset=".4" stop-color="white"/><stop offset="1" stop-color="black"/></radialGradient>
 <mask id="edgefade"><rect width="730" height="408" fill="url(#gridfade)"/></mask></defs>
 <rect width="730" height="408" fill="url(#crossgrid)" mask="url(#edgefade)"/>
 <g stroke="#99988e" fill="none"><path d="M6 210l225 -112L625 295M681 167L347 334L170 246" stroke-dasharray="5 4"/><path d="M130 299l268-134 173 86M39 244l200-100 134 67 208-104"/></g>
 ${stack(168, 112, 1)}${stack(144, 124, 2, 1)}${stack(120, 136, 1)}${stack(187, 145, 2)}${stack(164, 157, 1)}${stack(209, 178, 1, 0)}
 ${crate(344, 117, 120, 82, 49)}${sequence(6, (i) => crate(350 + i * 18, 120 + i * 9, 12, 2, 26))}${sequence(4, (i) => crate(379 + i * 19, 71 + i * 9, 10, 45, 4))}
 ${stack(335, 157, 1)}${stack(368, 172, 1, 0)}
 ${sequence(3, (i) => crate(508 + i * 31, 144 + i * 15.5, 22, 64, 14, i === 1))}${stack(571, 229, 1)}
 ${stack(291, 285, 2)}${stack(331, 305, 1)}${stack(374, 326, 2, 1)}${stack(268, 297, 1, 0)}${stack(309, 318, 1)}${stack(351, 338, 1)}
 <path id="rail" d="M62 222L158 270Q168 275 178 270L284 201Q300 193 313 200L465 276Q473 280 485 274L528 252L651 191Q667 183 667 163" fill="none" stroke="#f74b22" stroke-width="5"/>
 ${points.map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="12" fill="#f7f6f1" stroke="#fa4820"/><circle r="6.5" fill="#fa4820"/></g>`).join("")}
 <g stroke="#393a32" fill="none" stroke-width="1"><path d="M62 240v66h48M284 182V42h-46M528 272v79h44M667 145V70h-49"/></g>
 <g font-family="Mono,monospace" fill="currentColor" font-size="16">
 <text x="25" y="330">01 / ${l("INBOUND", "QABUL")}</text><text x="231" y="32">02 / ${l("STORAGE", "SAQLASH")}</text>
 <text x="514" y="377">03 / ${l("PICKING", "YIG‘ISH")}</text><text x="696" y="57" text-anchor="end">04 / ${l("DISPATCH", "JO‘NATISH")}</text></g></svg>`;
}
export function bridge({ l, link }) {
  return `<section class="wrap bridge">
 <div class="volume-id mono"><span class="kicker">SK. Atlas &nbsp; / &nbsp; Vol. III</span>${link("now")}</div>
 <div class="crossing"><div><span class="mono kicker">01 &nbsp; / &nbsp; ${l("Flow of goods", "Yuk harakati")}</span>
 <h2>${l("A world<br>in <em>motion</em>", "Dunyo<br><em>harakatda</em>")}<b>.</b></h2>
 <p>${l("A dot on a map becomes a warehouse door. Inside, two orders need the same aisle. Which should move first?", "Xaritadagi nuqta ombor eshigiga aylanadi. Ichkarida ikki buyurtma bitta yo‘lakdan o‘tishi kerak. Qaysi biri avval o‘tadi?")}</p>
 ${link("lab#picking", l("Trace a picking route", "Yig‘ish yo‘lini chizing"))}</div>
 <figure>${plate(l)}<figcaption class="mono">${l("Fig. 01 · Illustrative distribution flow", "01-rasm · Yuk taqsimotining shartli chizmasi")}</figcaption></figure></div></section>
 <svg class="connector" aria-hidden="true" hidden><path fill="none" stroke="#fa4820" stroke-linecap="round" stroke-linejoin="round"/><circle r="5" fill="#fa4820"/></svg>`;
}
export function observation({ l, link }) {
  const pts = globalThis.atlasModels.demand.map((v, i) => [
    56 + i * 29,
    199 - (v - 66) * 2.3,
  ]);
  return `<section class="wrap observation"><div><span class="kicker mono">02 &nbsp; / &nbsp; ${l("Data in motion", "Ma’lumotlar oqimi")}</span><h2>${display(l("From orders to patterns", "Talab qanday o‘zgaradi?"))}<b>.</b></h2>
 <p>${l("A single order has a destination. A year of orders can suggest what to stock next. How well would last month’s demand predict this month’s?", "Har bir buyurtmaning manzili bor. Bir yillik buyurtmalar qaysi mahsulotni g‘amlashni ko‘rsatishi mumkin. O‘tgan oyga qarab bu oyni qanday bashorat qilish mumkin?")}</p>
 ${link("lab/forecast", l("Compare forecasts", "Prognozlarni solishtiring"))}</div>
 <figure><svg viewBox="0 0 590 250" aria-hidden="true"><g font-size="14" font-family="Mono,monospace" fill="currentColor">${[80, 100, 120, 140].map((v) => `<path d="M48 ${199 - (v - 66) * 2.3}H568" stroke="#d0cfc7" stroke-dasharray="4 4"/><text x="10" y="${204 - (v - 66) * 2.3}">${v}</text>`).join("")}
 <text x="8" y="15">${l("UNITS", "DONA")}</text><path d="M48 24V199H568" fill="none" stroke="currentColor"/><text x="492" y="240">${l("MONTH", "OY")}</text>${pts.map(([x, y], i) => `<text x="${x}" y="220" text-anchor="middle">${i + 1}</text><circle class="sample" cx="${x}" cy="${y}" r="4.5"/>`).join("")}
 <path class="lineplot" d="M${pts.join("L")}" fill="none" stroke="#e9431e" stroke-width="2.5" pathLength="1"/></g></svg>
 <figcaption class="mono">${l("Fig. 02 · 18 months of synthetic demand", "02-rasm · 18 oylik shartli talab")}</figcaption></figure></section>`;
}
export function horizon(o) {
  const { l, x, site, pic, link, title, url } = o;
  return `<section class="wrap personal"><figure>${pic(site.portrait || site.aboutImage, x(site.portrait ? site.name : l("Freight train crossing a mountain valley", "Tog‘ vodiysidagi yuk poyezdi")))}<figcaption class="mono">${site.portrait ? x(site.name) : l("Concept illustration", "Konseptual tasvir")}</figcaption></figure>
 <div><span class="mono kicker">03 &nbsp; / &nbsp; ${title("about")}</span><h2>${l("Learning to<br><em>see systems</em>", "Tizimlarni<br><em>anglash</em>")}<b>.</b></h2><p>${x(site.statement)}</p><div class="rowlinks">${link("about")}${link("journey")}</div></div></section>
 <section class="wrap atlas-paths"><a class="chartlink" href="${url("knowledge")}"><svg viewBox="0 0 400 260" aria-hidden="true"><g fill="none" stroke="currentColor">${sequence(18, (i) => `<ellipse cx="200" cy="130" rx="${104 - i * 3}" ry="${41 + i * 2}" transform="rotate(${i * 10} 200 130)" stroke-width=".7"/>`)}</g>
 ${sequence(10, (i) => `<circle cx="${200 + 104 * Math.sin((i * Math.PI) / 5)}" cy="${130 + 104 * Math.cos((i * Math.PI) / 5)}" r="6" fill="#f64a21"/>`)}<circle cx="200" cy="130" r="17" fill="#fa4820"/></svg><span class="mono">${title("knowledge")} ${icon("upRight")}</span></a><div>${["education", "reading", "beyond", "horizons"].map((k) => link(k, title(k), "ch-link")).join("")}</div></section>`;
}
