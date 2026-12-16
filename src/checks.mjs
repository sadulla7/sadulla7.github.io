import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { strict as assert } from "node:assert";
export const digest = (a) =>
  createHash("sha256")
    .update(
      JSON.stringify([
        a.en.results,
        a.uz.results,
        a.comparison || null,
        a.prices || null,
      ]),
    )
    .digest("hex");
const translated = (s, label) => {
  for (const lang of ["en", "uz"])
    assert(
      typeof s?.[lang] === "string" && s[lang].trim(),
      label + " · " + lang,
    );
};
export function validate({ site, data, items, media, claims }) {
  const index = new Map();
  for (const record of media) {
    const { path, source, rights, kind, approval, width, height } = record;
    assert(
      /^assets\/images\/[\w.-]+$/.test(path) &&
        !index.has(path) &&
        existsSync(path),
      path,
    );
    assert(
      source &&
        rights &&
        kind &&
        width > 0 &&
        height > 0 &&
        [
          "owner-approved",
          "public-domain",
          "owner-review",
          "atlas-preview",
        ].includes(approval),
      path + " rights",
    );
    translated(record.alt, path);
    translated(record.caption, path);
    assert.equal(
      createHash("sha256").update(readFileSync(path)).digest("hex"),
      record.sha256,
      path + " changed, review media",
    );
    index.set(path, record);
  }
  for (const list of [
    data.chapters,
    data.studies,
    ...Object.values(data.goals),
    data.knowledge,
    data.experiments,
    data.books,
    data.archive,
    data.interests,
    data.gallery,
    site.education,
    site.journey,
  ]) {
    for (const row of list) {
      translated(row.title, row.id || "title");
      for (const k of [
        "deck",
        "body",
        "question",
        "intro",
        "method",
        "description",
        "topic",
        "full",
      ])
        if (k in row) translated(row[k], k);
    }
  }
  for (const a of data.chapters)
    for (const k of a.more)
      assert(
        data.chapters.some((b) => b.id === k) || k === "credentials",
        a.id + " unknown chapter " + k,
      );
  for (const a of data.knowledge)
    for (const k of a.links)
      assert(
        data.knowledge.some((b) => b.id === k),
        a.id + " orphan " + k,
      );
  for (const a of data.archive)
    for (const k of a.gallery || [])
      assert(
        data.gallery.some((g) => g.id === k),
        "Unknown gallery record " + k,
      );
  for (const a of [...site.education, ...site.journey])
    if (a.project)
      assert(
        items.some((b) => b.id === a.project),
        a.project,
      );
  for (const a of items) {
    assert(
      data.topics[a.category] &&
        ["ai-assisted", "independent", "team"].includes(a.assistance),
      a.id + " attribution",
    );
    translated(a.source, a.id + " provenance");
    if (a.evidence)
      assert(
        data.gallery.some((g) => g.id === a.evidence),
        a.id + " orphan evidence",
      );
    if (a.related)
      assert(
        data.chapters.some((c) => a.related === c.id),
        a.id + " orphan chapter",
      );
    if (a.comparison || a.prices || /\d/.test(a.en.results + a.uz.results)) {
      const ref = claims[a.id];
      assert(
        ref && ref.source && ref.kind && ref.digest === digest(a),
        a.id + " unreviewed numeric result",
      );
    }
  }
  for (const a of site.journal) {
    assert(
      data.topics[a.category] && a.body.en.length === a.body.uz.length,
      a.id + " translations",
    );
    if (a.layout)
      assert(a.layout.length === a.body.en.length, a.id + " layout");
    for (const lang of ["en", "uz"])
      a.body[lang].forEach((s, i) => {
        assert(s.trim(), a.id + " empty");
        if (a.layout?.[i] === "image")
          assert(
            data.gallery.some((g) => g.id === s),
            a.id + " missing figure",
          );
      });
  }
  return index;
}
export function dimensions(html, index) {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const name = tag.match(/src="\/([^"]+)"/)?.[1];
    const row = index.get(name);
    assert(row, "Media absent from manifest " + name);
    const cleaned = tag.replace(/ (?:width|height)="\d+"/g, "");
    const small = name.replace(/\.webp$/, "-820.webp");
    const alt = index.get(small);
    const versions =
      alt && alt !== row
        ? ` srcset="/${small} 820w, /${name} ${row.width}w" sizes="(max-width:720px) 88vw, ${tag.includes("fetchpriority") ? "88vw" : "50vw"}"`
        : "";
    return cleaned.replace(
      "<img ",
      `<img width="${row.width}" height="${row.height}"${versions} `,
    );
  });
}
export function verifyPages(pages) {
  const titles = new Set(),
    descriptions = new Set();
  for (const [route, html] of pages) {
    const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    if (route !== "/404.html") {
      assert(desc && !descriptions.has(desc), route + " duplicate description");
      assert(title && !titles.has(title), route + " duplicate title");
      titles.add(title);
      descriptions.add(desc);
    }
    assert(!html.includes("undefined"), route + " missing field");
    const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
    assert(ids.length === new Set(ids).size, route + " duplicate id");
    for (const [, ref] of html.matchAll(/href="([^"]+)"/g)) {
      if (/^https:\/\//.test(ref)) continue;
      assert(
        ref.startsWith("/") || ref.startsWith("#"),
        "Unexpected URL " + ref,
      );
      const [p, fragment] = ref.split("#"),
        target = p || route;
      if (target.startsWith("/assets/") || target === "/favicon.svg") continue;
      assert(pages.has(target), route + " → " + ref);
      if (fragment)
        assert(
          pages.get(target).includes('id="' + fragment + '"'),
          "Missing anchor " + ref,
        );
    }
  }
}
