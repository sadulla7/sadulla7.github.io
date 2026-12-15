// Small technical illustrations are rendered once at build time.
const repeat = (n, render) =>
  Array.from({ length: n }, (_, i) => render(i)).join("");
function warehouse() {
  // The plane is a close-up of a junction, independent of the recorded layout data.
  const block = (x, y, w, h, z, accent = false) => {
    const top = accent ? "var(--hot)" : "#fbfaf6",
      side = accent ? "#b62f10" : "#c5c4be";
    const left = accent ? "#dd4015" : "#e5e3dc";
    const sx = 260 + 22 * (x - y),
      sy = 137 + 11 * (x + y);
    const a = 22 * w,
      b = 22 * h;
    return `<g transform="translate(${sx} ${sy})" stroke="#383933" stroke-width=".8" stroke-linejoin="round">
     <path d="M0 0l-${b} ${b / 2}v-${z}l${b} -${b / 2}Z" fill="${left}"/>
     <path d="M0 0l${a} ${a / 2}v-${z}l-${a} -${a / 2}Z" fill="${left}"/>
     <path d="M${a} ${a / 2}l-${b} ${b / 2}v-${z}l${b} -${b / 2}Z" fill="${side}"/>
     <path d="M-${b} ${b / 2}l${a} ${a / 2}v-${z}l-${a} -${a / 2}Z" fill="${left}"/>
     <path d="M0 -${z}l${a} ${a / 2} -${b} ${b / 2} -${a} -${a / 2}Z" fill="${top}"/></g>`;
  };
  return `<g transform="matrix(22 11 -22 11 260 137)" fill="none">
 ${repeat(35, (i) => `<path d="M${i - 17.5} -18v36M-18 ${i - 17.5}h36" stroke="#cccac2" stroke-width=".025"/>`)}
 <path d="M-14 0h28" stroke="var(--hot)" stroke-width=".14"/>
 <path d="M0 -14v28" stroke="var(--ink)" stroke-dasharray=".31 .19" stroke-width=".1"/>
 <circle r=".8" stroke="var(--hot)" stroke-width=".06"/>
 <circle r=".21" fill="var(--hot)"/>
 </g>
 ${[-7.5, 1.5].map((x) => [-4.5, 1.5].map((y) => repeat(2, (j) => repeat(6, (i) => block(x + i, y + j * 2, 1, 1, 18)))).join("")).join("")}
 ${block(-2.45, -0.45, 0.9, 0.9, 9, true)}${block(-0.45, -3.45, 0.9, 0.9, 9, true)}`;
}
function interfaceStudy() {
  return `<g stroke="#65655e" fill="none" stroke-width=".62">
 ${repeat(15, (i) => `<path d="M102 122C170 ${110 - i * 5} 176 ${70 + i * 13} 260 122 S370 ${140 - i * 6} 418 122"/>`)}
 </g>
 <g stroke="var(--ink)" stroke-width="1.35" fill="var(--paper)">
 <path d="M44 88h66q10 0 10 10v38q0 10-10 10H71l-18 14v-14h-9q-10 0-10-10V98q0-10 10-10Z"/>
 <rect x="400" y="86" width="91" height="72" rx="6"/>
 <path d="M400 104h91M418 116v31m8-28h43m-43 9h25m-25 8h34" stroke-width="1"/>
 </g>
 <g fill="var(--hot)"><circle cx="62" cy="118" r="3"/><circle cx="77" cy="118" r="3"/><circle cx="92" cy="118" r="3"/><circle cx="411" cy="95" r="3"/></g>
 <circle cx="260" cy="122" r="93" fill="none" stroke="#99988e" stroke-dasharray="1.6 4.4"/>
 <g transform="translate(260 122)" fill="none" stroke="var(--hot)" stroke-width="1.3">
 ${repeat(29, (i) => `<ellipse rx="69" ry="39" transform="rotate(${(i * 180) / 29})"/>`)}
 </g><circle cx="260" cy="122" r="10" fill="var(--hot)"/>`;
}
const drawings = { aisle: warehouse, interfaces: interfaceStudy };
export function illustration(item, lang, e) {
  if (!item.drawing || !Object.hasOwn(drawings, item.drawing)) return "";
  return `<figure class="drawing"><svg viewBox="0 0 520 244" aria-hidden="true">${drawings[item.drawing]()}</svg>
 <figcaption>${e(item[lang].caption)}</figcaption></figure>`;
}
export function errorChart(low, high) {
  return `<svg class="error-lines" viewBox="0 0 480 180" aria-hidden="true">
 <g fill="none" stroke="#bfbbb1" stroke-dasharray="3 5"><path d="M160 12V150M320 12V150M0 110H480M0 70H480M0 30H480"/></g>
 <g text-anchor="middle" fill="currentColor" font-size="17"><text x="160" y="173">$${low}</text><text x="320" y="173">$${high}</text></g>
 <path stroke="#86837a" d="M0 150H480"/><g stroke-width="3" fill="none"><path class="rms"/><path class="mae"/></g>
 <g class="marker"><path stroke="var(--ink)" d="M0 10V150"/><circle r="6" class="rms"/><circle r="4" class="mae"/></g></svg>`;
}
