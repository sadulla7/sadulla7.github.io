import {
  readFileSync,
  existsSync,
  mkdtempSync,
  rmSync,
  cpSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const get = (f) => readFileSync(f, "utf8");
const pages = Array.from(
  get("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g),
  (m) => new URL(m[1]).pathname,
);
const pageFile = (p) => p.slice(1) + (p.endsWith("/") ? "index.html" : "");
const content = JSON.parse(get("content/site.json"));
const titles = new Set();
let count = 0;
for (const path of [...pages, "/404.html"]) {
  const text = get(pageFile(path));
  const title = text.match(/<title>([^<]+)<\/title>/)[1];
  assert(!titles.has(title), title);
  titles.add(title);
  assert.equal((text.match(/<h1>/g) || []).length, 1);
  if (path !== "/404.html") {
    assert(text.includes('rel="canonical" href="' + content.url + path + '"'));
    assert(text.includes('hreflang="x-default"'));
    const og = text.match(/og:image" content="([^"]+)"/)[1];
    assert(existsSync(pageFile(new URL(og).pathname)));
    JSON.parse(text.match(/application\/ld\+json">([^<]+)/)[1]);
  }
  assert(!text.includes("undefined"));
  for (const [, value] of text.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const link = new URL(value, content.url + path);
    if (link.origin !== content.url) {
      assert(link.protocol === "https:");
      continue;
    }
    const target = pageFile(link.pathname);
    assert(existsSync(target), path + " links to " + value);
    if (link.hash)
      assert(get(target).includes('id="' + link.hash.slice(1) + '"'), value);
    count++;
  }
}
console.log(
  pages.length + " sitemap URLs and 404. " + count + " local URLs verified.",
);
// Isolate publishing tests from the real working tree.
const sandbox = mkdtempSync(join(tmpdir(), "portfolio-test-"));
try {
  for (const f of ["src", "content", "assets", "build.mjs"])
    cpSync(resolve(f), join(sandbox, f), { recursive: true });
  const run = () =>
    execFileSync(process.execPath, ["build.mjs"], {
      cwd: sandbox,
      stdio: "pipe",
    });
  const save = (n, json) =>
    writeFileSync(join(sandbox, "content", n + ".json"), JSON.stringify(json));
  run();
  for (const p of pages)
    assert.equal(
      get(pageFile(p)),
      get(join(sandbox, pageFile(p))),
      "Regenerate HTML with node build.mjs",
    );
  const a = structuredClone(content);
  const title = { en: "Publishing test", uz: "Nashr sinovi" },
    body = { en: ["Text"], uz: ["Matn"] },
    date = "2026";
  const journal = JSON.parse(get("content/journal.json"));
  save("journal", [
    ...journal,
    { status: "draft", id: "hidden-test" },
    {
      status: "published",
      id: "qa-check",
      date: "2026-12-16",
      title,
      body,
      category: "notes",
    },
  ]);
  a.certificates.push({
    status: "published",
    date,
    title,
    url: a.profiles.GitHub,
  });
  writeFileSync(join(sandbox, "assets/sample.pdf"), "%PDF-1.4\n%%EOF");
  a.resume = "assets/sample.pdf";
  const archive = JSON.parse(get("content/archive.json"));
  save("archive", [
    ...archive,
    {
      status: "published",
      id: "sample",
      category: "maths",
      title,
      description: title,
      pdf: "assets/sample.pdf",
      academic: true,
    },
  ]);

  a.portrait = "assets/images/share.jpg";
  save("site", a);
  run();
  for (const lang of ["", "uz/"]) {
    const read = (path) => get(join(sandbox, lang + path + "index.html"));
    assert(read("credentials/").includes(title[lang === "uz/" ? "uz" : "en"]));
    assert(read("resume/").includes('download href="/assets/sample.pdf"'));
    assert(read("academic/").includes('data="/assets/sample.pdf"'));
    assert(read("archive/").includes('download href="/assets/sample.pdf"'));
    assert(read("about/").includes('src="/assets/images/share.jpg"'));
    assert(
      read("journal/qa-check/").includes(title[lang === "uz/" ? "uz" : "en"]),
    );
    assert(!existsSync(join(sandbox, lang + "journal/hidden-test/index.html")));
  }
  save("archive", archive);
  save("site", { ...content, certificates: [] });
  save("journal", journal);
  run();
  assert(!existsSync(join(sandbox, "credentials/index.html")));
  assert(!existsSync(join(sandbox, "journal/qa-check/index.html")));
  const items = JSON.parse(get("content/projects.json"));
  const published = items.find((a) => a.status === "published");
  const extra = structuredClone(published);
  extra.id = "qa-new-project";
  extra.en.results = "No evaluation yet.";
  extra.uz.results = "Hali baholanmagan.";
  extra.en.title = "Testing a fourth case";
  extra.uz.title = "To‘rtinchi loyiha sinovi";
  extra.en.summary = "Temporary case for testing additions.";
  extra.uz.summary = "Yangi loyiha qo‘shish sinovi.";
  delete extra.demo;
  for (const key of ["comparison", "drawing", "prices", "evidence", "related"])
    delete extra[key];
  for (const l of ["en", "uz"]) {
    for (const key of ["action", "caption", "example", "synopsis"])
      delete extra[l][key];
  }
  save("projects", [...items, extra]);
  run();
  for (const prefix of ["", "uz/"]) {
    assert(
      get(join(sandbox, prefix + "work/index.html")).includes(
        "projects/qa-new-project/",
      ),
    );
    const testPage = get(
      join(sandbox, prefix + "projects/qa-new-project/index.html"),
    );
    assert(
      !testPage.includes("undefined") && !testPage.includes("case-action"),
    );
    assert(testPage.includes("projects/" + published.id + "/"));
  }
  save("projects", items);
  run();
  assert(!existsSync(join(sandbox, "projects/qa-new-project/index.html")));
  assert(!existsSync(join(sandbox, "uz/projects/qa-new-project/index.html")));
  save("projects", [
    ...items,
    { id: "secret-draft", status: "draft", unverified: true },
  ]);
  run();
  assert(!get(join(sandbox, "atlas/index.html")).includes("secret-draft"));
  for (const invalidate of [
    (a) => (a.uz.summary = ""),
    (a) => (a.demo = "absent"),
    (a) => (a.en.results = "Saved 40%"),
    (a) => (a.evidence = "unknown"),
  ]) {
    const invalid = structuredClone(extra);
    invalidate(invalid);
    save("projects", [...items, invalid]);
    assert.throws(run);
  }
  save("projects", [...items, published]);
  assert.throws(run);
  console.log(
    "Rebuild matches. Optional sections, removal and duplicate slug rejection passed.",
  );
} finally {
  rmSync(sandbox, { recursive: true, force: true });
}

import "../assets/models.js";
const { walk, optimise, stock, market } = globalThis.atlasModels;
assert.equal(walk([0]).length, 35.2);
assert.equal(optimise([0, 4, 2, 1, 5]).length, 161.4);
assert.equal(stock(6, 20, 40).loss, 62);
assert.equal(market(30, 0).demand, 40);
assert.equal(market(30, 0).supply, 40);
for (let mask = 0; mask < 64; mask++) {
  const ids = Array.from({ length: 6 }, (_, i) => i).filter(
    (i) => mask & (1 << i),
  );
  const route = optimise(ids);
  assert.deepEqual([...route.order].sort(), ids);
  assert(route.length <= walk(ids).length);
  assert.deepEqual(route.points.at(0), route.points.at(-1));
}
for (let delay = 1; delay <= 7; delay++)
  for (const max of [0, 18, 65])
    for (const lot of [10, 32, 70]) {
      const { days, loss } = stock(delay, max, lot);
      assert.equal(days.length, 14);
      assert(days.every((d) => d.qty >= 0));
      assert.equal(
        days.at(-1).qty,
        40 + loss + days.reduce((q, d) => q + d.inbound - d.need, 0),
      );
    }
for (let shift = -20; shift <= 30; shift++) {
  const { eq } = market(25, shift);
  const { supply, demand } = market(eq, shift);
  assert(Math.abs(supply - demand) < 1e-10);
}
console.log("Laboratory calculations passed.");
