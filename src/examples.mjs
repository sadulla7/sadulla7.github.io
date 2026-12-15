import { errorChart } from "./figures.mjs";
// Optional teaching examples share the case-study layout.
export function example(item, lang, e) {
  const sample = item[lang].example;
  if (!sample) return "";
  const { heading, description, cases, note, label } = sample;
  let exercise = "";
  if (cases) {
    exercise = cases
      .map(
        ([question, answer]) =>
          `<details><summary>${e(question)}</summary><p>${e(answer)}</p></details>`,
      )
      .join("");
  } else if (item.prices) {
    const [low, high] = item.prices;
    const step = high - low;
    exercise = `<div class="estimate" data-low="${low}" data-high="${high}">
     <label for="price">${e(label)}</label>
     <output for="price" id="price-value"></output>
     ${errorChart(low, high)}<input type="range" min="${low - step}" max="${high + step}" step="1" value="${Math.floor((low + high) / 2)}" id="price">
     <div class="score" aria-live="polite"><span>MAE <strong></strong></span><span>RMSE <strong></strong></span></div>
     <p>${e(note)}</p></div>`;
  }
  return `<figure class="chart example ${cases ? "" : "math"}"><h3>${e(heading)}</h3><p>${e(description)}</p>${exercise}</figure>`;
}
