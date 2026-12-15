// From the repo root. npm install --no-save playwright axe-core
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const root = process.env.TEST_URL || "http://127.0.0.1:4173";
const routes = [
  "/",
  "/uz/",
  ...require("../content/projects.json").flatMap((a) => [
    "/projects/" + a.id + "/",
    "/uz/projects/" + a.id + "/",
  ]),
  "/404.html",
];
const errors = [],
  issues = [],
  checks = [];
function watch(p) {
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  p.on("request", (r) => {
    if (!r.url().startsWith(root)) errors.push("external request " + r.url());
  });
}
async function audit(p, key) {
  await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const result = await p.evaluate(async () => {
    const { violations } = await window.axe.run({
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
    });
    return violations.map((v) => [
      v.id,
      v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
    ]);
  });
  if (result.length) issues.push([key, result]);
}
(async () => {
  const b = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  );
  try {
    console.log("Chromium", b.version());
    const p = await b.newPage({ reducedMotion: "reduce" });
    watch(p);
    p.setDefaultTimeout(4000);
    for (const route of routes) {
      await p.goto(root + route);
      await p.evaluate(() => document.fonts.ready);
      await p.evaluate(() =>
        Promise.all(
          [...document.images].map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        ),
      );
      assert.equal(await p.locator("main h1").count(), 1);
      assert.equal(
        await p.locator("html").getAttribute("lang"),
        route.startsWith("/uz/") ? "uz" : "en",
      );
      if (route !== "/404.html") {
        assert.equal(
          await p.locator('link[rel="canonical"]').getAttribute("href"),
          "https://sadulla7.github.io" + route,
        );
        assert.equal(await p.locator("link[hreflang]").count(), 3);
      }
      const bad = await p.evaluate(() =>
        Array.from(document.links)
          .filter(
            (a) =>
              a.origin === location.origin &&
              a.pathname === location.pathname &&
              a.hash &&
              !document.getElementById(a.hash.slice(1)),
          )
          .map((a) => a.href),
      );
      assert.deepEqual(bad, []);
      for (const width of [
        320, 360, 390, 430, 721, 768, 820, 901, 1024, 1280, 1366, 1440, 1920,
      ]) {
        await p.setViewportSize({ width, height: width === 1366 ? 768 : 900 });
        const over = await p.evaluate(() => {
          let found = [];
          if (document.documentElement.scrollWidth > innerWidth + 1)
            found.push("body");
          for (const e of document.querySelectorAll(
            "h1,h2,h3,p,button,.location,.langs,.project-info,.calls,.mono,.bar,.entry",
          )) {
            if (e.clientWidth && e.scrollWidth > e.clientWidth + 3)
              found.push(e.className + " / " + e.textContent.slice(0, 30));
          }
          const a = document
              .querySelector("header nav")
              .getBoundingClientRect(),
            r = document.querySelector(".actions").getBoundingClientRect();
          if (a.width && a.right > r.left) found.push("navigation collision");
          return found;
        });
        if (over.length) issues.push([route, width, over]);
        if (width === 390 || width === 1440) await audit(p, route + width);
        checks.push([route, width]);
      }
    }
    console.log(
      "Layout checks",
      checks.length,
      "axe checks",
      routes.length * 2,
      JSON.stringify(issues),
    );
    await p.setViewportSize({ width: 390, height: 844 });
    await p.goto(root + "/");
    await p.locator(".mobile-toggle").click();
    assert.equal(await p.locator("nav").isVisible(), true);
    await p.keyboard.press("Escape");
    assert.equal(await p.locator("nav").isVisible(), false);
    await p.locator(".mobile-toggle").click();
    await p.locator('nav a[href="#projects"]').click();
    await p.waitForURL("**/#projects");
    await p.locator("[data-view=list]").click();
    assert.equal(await p.locator(".projects.compact").count(), 1);
    await p.locator("[data-view=gallery]").click();
    await p.locator("summary").nth(1).click();
    assert.equal(await p.locator("details[open]").count(), 2);
    await p.locator("[data-switch]").click();
    await p.waitForURL("**/uz/#projects");
    await p.locator(".project").first().click();
    await p.waitForURL("**/uz/projects/warehouse-digital-twin/");
    await p.locator(".case-action").click();
    await p.waitForURL("**/warehouse-digital-twin/#results");
    await p.locator('[data-metric="1"]').click();
    assert.deepEqual(
      await p.locator(".plot:visible strong").allTextContents(),
      ["93", "63", "70"],
    );
    await p.locator('[data-metric="2"]').click();
    assert.deepEqual(
      await p.locator(".plot:visible strong").allTextContents(),
      ["5078", "5122", "5276"],
    );
    await p.locator(".next").click();
    await p.waitForURL("**/uz/projects/aeldis/");
    await p.locator("[data-switch]").click();
    await p.waitForURL("**/projects/aeldis/");
    assert.equal(new URL(p.url()).pathname, "/projects/aeldis/");
    await p.locator(".example summary").first().click();
    assert.ok(await p.locator(".example details[open] p").isVisible());
    await p.locator(".next").click();
    await p.waitForURL("**/projects/rent-prediction/");
    await p.locator("#price").fill("3495");
    assert.deepEqual(await p.locator(".score strong").allTextContents(), [
      "$152.50",
      "$215.67",
    ]);
    assert.equal(await p.locator("circle.mae").getAttribute("cy"), "110");
    const rmsHeight = Number(await p.locator("circle.rms").getAttribute("cy"));
    await p.locator("#price").fill("3647");
    assert.equal(await p.locator("circle.mae").getAttribute("cy"), "110");
    assert.ok(
      Number(await p.locator("circle.rms").getAttribute("cy")) > rmsHeight,
    );
    await p.locator(".return").click();
    await p.waitForURL("**/#projects");
    await p.locator(".logo").first().click();
    await p.waitForURL(root + "/");
    await p.waitForSelector(".atlas.ready");
    const c = p.locator("canvas");
    await c.focus();
    const frame = async () => {
      await p.waitForTimeout(160);
      return c.evaluate((el) => el.toDataURL());
    };
    const base = await frame();
    assert.equal(await p.locator("[data-motion]").isVisible(), false);
    assert.ok((await frame()) === base, "idle reduced motion");
    await p.keyboard.press("ArrowRight");
    assert.ok((await frame()) !== base, "keyboard rotate");
    await p.keyboard.press("Home");
    assert.ok((await frame()) === base, "reset");
    await p.locator("[data-layer]").click();
    assert.ok((await frame()) !== base, "change globe layer");
    await p.locator("[data-layer]").click();
    await p.locator("[data-place='0']").focus();
    assert.match(await p.locator(".flight-note").innerText(), /LONDON.*km/is);
    await p.keyboard.press("Escape");
    assert.ok(await p.locator(".flight-note").isHidden());
    await p.locator("[data-rotate=ArrowLeft]").click();
    assert.ok((await frame()) !== base, "single tap rotate");
    await p.locator("[data-rotate=Home]").click();
    const box = await c.boundingBox();
    await p.mouse.move(box.x + 125, box.y + 100);
    await p.mouse.down();
    await p.mouse.move(box.x + 212, box.y + 120, { steps: 7 });
    await p.mouse.up();
    assert.ok((await frame()) !== base, "drag");
    await p.locator("[data-rotate=Home]").click();
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.reload();
    await p.locator("[data-motion]").click();
    assert.ok((await frame()) === (await frame()), "pause");
    await p.locator("[data-motion]").click();
    assert.ok((await frame()) !== (await frame()), "play");
    const plain = await b.newPage({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 850 },
    });
    watch(plain);
    await plain.goto(root + "/uz/");
    assert.ok(await plain.locator(".sphere img.poster").isVisible());
    assert.ok(await plain.locator("nav").isVisible());
    await plain.locator(".project").first().click();
    assert.equal(await plain.locator(".plot:visible").count(), 3);
    console.log(
      "Interactions passed. Network and console errors",
      JSON.stringify(errors),
    );
    assert.equal(errors.length + issues.length, 0);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
