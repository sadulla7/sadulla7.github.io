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
  const title = a.education[0].title,
    body = a.about,
    date = a.education[0].year;
  a.journal.push({ id: "qa-check", date, title, body });
  a.certificates.push({ date, title, url: a.profiles.GitHub });
  a.resume = "assets/images/share.jpg";
  a.portrait = "assets/images/share.jpg";
  save("site", a);
  run();
  for (const lang of ["", "uz/"]) {
    const home = get(join(sandbox, lang + "index.html"));
    assert(home.includes('id="journal"') && home.includes('id="certificates"'));
    assert(
      home.includes("download href=") && home.includes('class="portrait"'),
    );
    assert(existsSync(join(sandbox, lang + "journal/qa-check/index.html")));
  }
  save("site", content);
  run();
  assert(!existsSync(join(sandbox, "journal/qa-check/index.html")));
  const items = JSON.parse(get("content/projects.json"));
  const extra = structuredClone(items[0]);
  extra.id = "qa-new-project";
  for (const key of ["comparison", "drawing", "prices"]) delete extra[key];
  for (const l of ["en", "uz"]) {
    for (const key of ["action", "caption", "example", "synopsis"])
      delete extra[l][key];
  }
  save("projects", [...items, extra]);
  run();
  for (const prefix of ["", "uz/"]) {
    assert(
      get(join(sandbox, prefix + "index.html")).includes(
        "projects/qa-new-project/",
      ),
    );
    const testPage = get(
      join(sandbox, prefix + "projects/qa-new-project/index.html"),
    );
    assert(
      !testPage.includes("undefined") && !testPage.includes("case-action"),
    );
    assert(testPage.includes("projects/" + items[0].id + "/"));
  }
  save("projects", items);
  run();
  assert(!existsSync(join(sandbox, "projects/qa-new-project/index.html")));
  assert(!existsSync(join(sandbox, "uz/projects/qa-new-project/index.html")));
  save("projects", [...items, items[0]]);
  assert.throws(run);
  console.log(
    "Rebuild matches. Optional sections, removal and duplicate slug rejection passed.",
  );
} finally {
  rmSync(sandbox, { recursive: true, force: true });
}
