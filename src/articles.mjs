import { example } from "./examples.mjs";
import { icon } from "./icons.mjs";
export const topics = [
  "problem",
  "objective",
  "research",
  "approach",
  "architecture",
  "design",
  "implementation",
  "results",
  "lessons",
  "future",
];
function chart(t, series) {
  return `<figure class="chart"><h3>${t.chart}</h3><p>${t.chartIntro}</p>
 <div class="choices">${t.metrics.map((v, i) => `<button data-metric="${i}" aria-pressed="${i === 0}">${v}</button>`).join("")}</div>
 <div aria-live="polite">${series.map((row, i) => `<div class="plot"><h4>${t.metrics[i]}</h4>${row.map((value, j) => `<div><span>${t.layouts[j]}</span><span class="bar"><i style="width:${(100 * value) / Math.max(...row)}%"></i></span><strong>${value}</strong></div>`).join("")}<p>${t.chartNote[i]}</p></div>`).join("")}</div></figure>`;
}
export function project({ t, home, items, lang, e }, item) {
  const p = item[lang],
    idx = items.indexOf(item),
    next = items[(idx + 1) % items.length];
  return `<article class="wrap study">
 <a class="return" href="${home}#projects">${icon("arrow")} ${t.back}</a>
 <div class="mono">${t.study} &nbsp; / &nbsp; ${String(idx + 1).padStart(2, "0")} &nbsp; / &nbsp; ${e(p.tag)}</div>
 <h1>${e(p.title)}<b>.</b></h1>
 <div class="opening" id="overview"><div><h2 class="mono">${t.overview}</h2><p>${e(p.summary)}</p></div><span>${e(p.credit)}</span></div>
 <figure class="banner"><img width="1440" height="810" src="/${item.image}" alt="${e(p.alt)}" fetchpriority="high"><figcaption class="mono">${t.illustration}</figcaption></figure>
 <div class="reader"><aside><h2 class="mono">${t.toc}</h2>${topics.map((k) => `<a href="#${k}">${t[k]}</a>`).join("")}</aside>
 <div>${topics.map((k) => `<section id="${k}"><h2>${t[k]}</h2><p>${e(p[k])}</p>${k === "results" && item.comparison ? chart(t, item.comparison) : ""}${(k === "design" && p.example?.cases) || (k === "implementation" && item.prices) ? example(item, lang, e) : ""}</section>`).join("")}</div></div>
 ${items.length > 1 ? `<a class="next" href="${home}projects/${next.id}/"><span class="mono">${t.more}</span>${e(next[lang].title)} ${icon("arrow")}</a>` : ""}</article>`;
}
export function post({ t, home, lang, e }, item) {
  return `<article class="wrap study post"><a class="return" href="${home}#journal">${icon("arrow")} ${t.journal}</a>
 <div class="mono">${e(item.date)}</div><h1>${e(item.title[lang])}</h1>
 ${item.image ? `<img src="/${item.image}" alt="${e(item.alt[lang])}">` : ""}
 ${item.body[lang].map((s) => `<p>${e(s)}</p>`).join("")}</article>`;
}
