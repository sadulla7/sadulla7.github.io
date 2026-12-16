import { plate } from "./parts.mjs";
import { illustration } from "./figures.mjs";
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
  "limits",
  "lessons",
  "future",
];
function chart(t, series) {
  return `<figure class="chart"><h3>${t.chart}</h3><p>${t.chartIntro}</p>
 <div class="choices">${t.metrics.map((v, i) => `<button data-metric="${i}" aria-pressed="${i === 0}">${v}</button>`).join("")}</div>
 <div aria-live="polite">${series.map((row, i) => `<div class="plot"><h4>${t.metrics[i]}</h4>${row.map((value, j) => `<div><span>${t.layouts[j]}</span><span class="bar"><i style="width:${(100 * value) / Math.max(...row)}%"></i></span><strong>${value}</strong></div>`).join("")}<p>${t.chartNote[i]}</p></div>`).join("")}</div></figure>`;
}
export function project(o, item) {
  const { t, home, items, lang, e } = o;
  const p = item[lang],
    idx = items.indexOf(item),
    next = items[(idx + 1) % items.length];
  const words = p.title.split(" ");
  const title =
    words.length > 1
      ? words.slice(0, -1).map(e).join(" ") +
        " <em>" +
        e(words.at(-1)) +
        "</em>"
      : e(p.title);
  const feature = item.comparison
    ? "results"
    : p.example?.cases
      ? "design"
      : item.prices
        ? "implementation"
        : "";
  return `<article class="wrap study">
 <div class="case-line"><a class="return" href="${home}work/">${icon("arrow")} ${t.back}</a>
 <span class="mono">${t.study} &nbsp; / &nbsp; ${String(idx + 1).padStart(2, "0")}</span></div>
 <div class="kicker mono">${e(p.tag)}</div>
 <h1>${title}<b>.</b></h1>
 <div class="opening" id="overview"><div><h2 class="mono">${t.overview}</h2><p>${e(p.summary)}</p>
 ${feature && p.action ? `<a class="case-action read" href="#${feature}">${e(p.action)} ${icon("down")}</a>` : ""}</div>
 <dl>${["role", "status"].map((k) => `<div><dt class="mono">${t[k]}</dt><dd>${e(p[k === "role" ? "role" : "credit"])}</dd></div>`).join("")}</dl></div>
 <div class="evidence-note"><div><span class="kicker mono">${o.l("Evidence & scope", "Dalil va chegaralar")}</span>
 <p>${o.x(item.source)}</p></div><div>${item.evidence ? o.link("#" + item.evidence, o.l("View evidence", "Dalilni ko‘rish")) : ""}${item.demo ? o.link(item.demo, o.l("Related example", "Bog‘liq misol")) : ""}</div></div>
 <figure class="banner"><img width="1440" height="810" style="view-transition-name:cover-${item.id}" src="/${item.image}" alt="${e(p.alt)}" fetchpriority="high"><figcaption class="mono">${t.illustration}</figcaption></figure>
 <div class="reader"><aside><h2 class="mono">${t.toc}</h2>${topics.map((k) => `<a href="#${k}">${t[k]}</a>`).join("")}</aside>
 <div>${topics.map((k, i) => `<section id="${k}"><h2><span class="mono" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>${t[k]}</h2><p>${e(p[k])}</p>${k === "implementation" && item.evidence ? plate(o, item.evidence) : ""}${k === "architecture" ? illustration(item, lang, e) : ""}${k === "results" && item.comparison ? chart(t, item.comparison) : ""}${(k === "design" && p.example?.cases) || (k === "implementation" && item.prices) ? example(item, lang, e) : ""}</section>`).join("")}</div></div>
 ${item.related && o.published(item.related) ? o.link(item.related, o.l("Continue in ", "Davomi · ") + o.title(item.related), "branch-link") : ""}
 ${items.length > 1 ? `<a class="next" href="${home}projects/${next.id}/"><img src="/${next.image}" loading="lazy" width="248" height="146" alt=""><div><span class="mono">${t.more}</span>${e(next[lang].title)}</div> ${icon("arrow")}</a>` : ""}</article>`;
}
