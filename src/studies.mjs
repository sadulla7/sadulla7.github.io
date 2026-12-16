import "../assets/models.js";
import "../assets/instruments.js";
import { display, num } from "./parts.mjs";
import { icon } from "./icons.mjs";

export function studyLinks(o) {
  const { l, data, x, url } = o;
  return `<div class="study-shelf"><p class="mono kicker">${l("Simulated data · Open a model", "Shartli ma’lumot · Modelni oching")}</p>${data.studies.map((a, i) => `<a href="${url("lab/" + a.id)}"><span class="mono">L–${num(i)}</span>${x(a.title)}${icon("upRight")}</a>`).join("")}</div>`;
}
function controls(id, l) {
  const { limits, roads } = globalThis.atlasModels;
  const slider = (
    [min, max, step, value],
    i,
    name,
  ) => `<div class="dial"><label for="num${i}">${name}</label>
 <input id="num${i}" required type="number" inputmode="numeric" min="${min}" max="${max}" step="${step}" value="${value}">
 <input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${value}"></div>`;
  if (id === "reorder")
    return limits
      .map((p, i) =>
        slider(
          p,
          i,
          [
            l("Demand · units/day", "Talab · dona/kun"),
            l("Lead time · days", "Yetkazish · kun"),
            l("Buffer · units", "Ehtiyot zaxirasi · dona"),
          ][i],
        ),
      )
      .join("");
  if (id === "forecast")
    return slider([2, 6, 1, 3], 0, l("Window · months", "Davr · oy"));
  const nodes = [..."ABCDEF"].map((c) => [c, c]);
  const menu = (label, items, selected) =>
    `<label class="choose">${label}<select>${items.map(([val, s]) => `<option value="${val}" ${val === selected ? "selected" : ""}>${s}</option>`).join("")}</select></label>`;
  return (
    menu(l("From", "Boshlanish"), nodes, "A") +
    menu(l("To", "Manzil"), nodes, "C") +
    menu(
      l("Closed road", "Yopiq yo‘l"),
      [["", l("None", "Yo‘q")], ...roads.map(([a, b]) => [a + b, a + "–" + b])],
      "",
    ) +
    menu(
      l("Compare by", "Mezon"),
      [
        ["km", l("Distance", "Masofa")],
        ["min", l("Time", "Vaqt")],
      ],
      "km",
    )
  );
}
export function study(o, a, small = false) {
  const { lang, x, l, link, data, home } = o;
  const i = data.studies.indexOf(a),
    id = a.id,
    view = globalThis.instrument(id, lang);
  const title = display(x(a.title)),
    tag = l("Synthetic data", "Shartli ma’lumot");
  const caption = `<span class="mono kicker">L–${num(i)} &nbsp; / &nbsp; ${tag}</span>`;
  const notes = {
    reorder: l(
      "Daily demand × lead time + safety stock gives the reorder point (ROP). Inventory position equals stock on hand plus stock on order minus backorders. Place an order when this position reaches or falls below ROP. The rule determines when to order. Order size is a separate decision.",
      "Kunlik talab × yetkazish muddati + ehtiyot zaxirasi buyurtma nuqtasini (ROP) beradi. Zaxira pozitsiyasi ombordagi qoldiq va yo‘ldagi buyurtmalar yig‘indisidan bajarilmagan talabni ayirish orqali topiladi. Pozitsiya ROPga teng yoki undan past bo‘lsa, buyurtma beriladi. Buyurtma hajmi alohida tanlanadi.",
    ),
    forecast: l(
      "The horizontal axis is month and the vertical axis is units. Compare the two estimates on the shaded test interval. MAE is the mean absolute error in units. A dash means there is too little history.",
      "Gorizontal o‘qda oy, vertikal o‘qda dona. Belgilangan olti oylik davr uchun ikkala usulni solishtiring. MAE mutlaq xatolarning o‘rtachasini dona hisobida beradi. Chiziqcha kuzatuvlar yetishmaganini bildiradi.",
    ),
    routes: l(
      "Numbers on the roads use your selected unit. A dashed edge marked × is closed. The table lists the weights in both units.",
      "Yo‘ldagi sonlar tanlangan birlikda. × belgili uzuq chiziq yopilgan yo‘lni bildiradi. Ikkala o‘lchov ham jadvalda keltirilgan.",
    ),
  };
  const block = `<div class="trial" data-study="${id}">
 <div class="apparatus"><div data-graphic aria-hidden="true">${view.visual}</div><div data-calc>${view.calc}</div><div data-answer role="status" aria-live="polite" aria-atomic="true">${view.result}</div></div>
 <div class="settings">${small ? caption + "<h2>" + title + "<b>.</b></h2>" : ""}<p>${x(a.deck)}</p><form aria-label="${x(a.title)}">${controls(id, l)}<button type="reset">↺ &nbsp; ${l("Reset", "Tiklash")}</button></form>
 ${small ? link("lab/" + id, l("How the rule works", "Qoida qanday ishlaydi")) : ""}
 <noscript>${l("Default example. Enable JavaScript to change inputs.", "Dastlabki misol. Qiymatlarni o‘zgartirish uchun JavaScriptni yoqing.")}</noscript></div></div>`;
  if (small)
    return `<section class="black"><div class="wrap lab-sample">${block}</div></section>`;
  const next = data.studies[(i + 1) % data.studies.length];
  return `<article class="wrap paper-lab"><div class="volume-id mono">${link("lab")}${caption}</div>
 <h1>${title}<b>.</b></h1>${block}
 <div class="method"><div><h2>${display(l("Model notes", "Model izohi"))}</h2><p>${notes[id]}</p><p>${x(a.method)}</p></div>
 <div data-table>${view.table}</div></div>
 <div class="after">${link("lab/" + next.id, l("Next model · ", "Keyingi model · ") + x(next.title), "ch-link")}</div></article>`;
}
