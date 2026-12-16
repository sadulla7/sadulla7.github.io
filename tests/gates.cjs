const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.TEST_URL || "http://127.0.0.1:4173";
(async () => {
  const b = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  );
  try {
    const errors = [];
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(5500);
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.on("pageerror", (e) => errors.push(e.message));
    const find = (s) => p.locator(s),
      go = (slug) => p.goto(base + slug),
      total = async (n) => {
        await find('[data-total="' + n + '"]').waitFor();
        const bars = await find(".bands i").evaluateAll((items) =>
          items.map((x) => [+x.dataset.val, x.getBoundingClientRect().width]),
        );
        assert.equal(bars[0][0] + bars[1][0], n);
        assert(
          Math.abs(bars[0][1] / (bars[0][1] + bars[1][1]) - bars[0][0] / n) <
            0.002,
        );
      };
    await go("/");
    await find(".quick").tap();
    await p.waitForURL("**/profile/");
    await find('.fast a[href*="github.com"]').waitFor();
    assert(await find('.fast a[href*="linkedin.com"]').count());
    await p.goBack();
    await find(".quick").waitFor();
    await p.goForward();
    await find(".fast").waitFor();
    await find(".atlas-key").focus();
    await p.keyboard.press("Enter");
    await p.keyboard.press("Tab");
    assert(
      await p.evaluate(
        () => document.activeElement.closest("dialog")?.id === "contents",
      ),
    );
    await p.keyboard.press("Escape");
    await p.waitForFunction(() => document.activeElement.matches(".atlas-key"));
    await go("/lab/reorder/");
    await total(650);
    for (const [inputs, n] of [
      [[20, 1, 0], 20],
      [[200, 14, 500], 3300],
      [[100, 5, 0], 500],
      [[990, 35, 777], 3300],
      [["", "", ""], 650],
    ]) {
      for (const [i, v] of inputs.entries()) {
        const el = find("#num" + i);
        await el.fill(String(v));
        await el.press("Tab");
      }
      await total(n);
    }
    await find("form button[type=reset]").tap();
    await total(650);
    await find("input[type=range]").nth(1).press("ArrowRight");
    await total(750);
    await p.reload();
    await total(750);
    await find("[data-switch]").click();
    await p.waitForURL("**/uz/lab/reorder/**");
    await total(750);
    assert.match(await find("[data-answer]").innerText(), /donaga/);
    await go("/lab/forecast/");
    for (let i = 2; i <= 6; i++) {
      await find("#num0").fill(String(i));
      assert.match(await find("[data-answer]").innerText(), /n = 6/);
      assert.equal(await find("tbody tr").count(), 18);
    }
    await go("/lab/routes/");
    const menus = find("form select"),
      txt = () => find("[data-answer]").innerText();
    assert.match(await txt(), /5 km/);
    await menus.nth(2).selectOption("BC");
    assert.match(await txt(), /8 km/);
    await menus.nth(1).selectOption("F");
    await menus.nth(2).selectOption("EF");
    assert.match(await txt(), /No route/);
    await find("form button").tap();
    await find("[data-answer]").filter({ hasText: "5 km" }).waitFor();
    await menus.last().selectOption("min");
    assert.match(await txt(), /8 min/);
    console.log(
      "Recruiter links, Back/Forward, focus return, three lab UIs, numeric bounds, keyboard, reset, cross-language URL state passed",
    );
    await go("/work/");
    await find("main select").selectOption("data");
    assert.equal(await find(".project:visible").count(), 1);
    await find("main .reset-query").click();
    assert.equal(await find(".project:visible").count(), 3);
    await go("/knowledge/");
    await find(".subject-list summary").press("Enter");
    await find("main input").fill("robot");
    await find(".subject-list a:visible").press("Enter");
    assert.match(await find(".field-note:visible h2").innerText(), /Robotics/i);
    await p.reload();
    await find("#field-8:visible").waitFor();
    await go("/atlas/");
    await find("main input").fill("no-match-xyz");
    assert(await find("main [data-none]").isVisible());
    await find("main input").press("Escape");
    assert(await find("main [data-none]").isHidden());
    await go("/uz/");
    await find(".atlas.ready").waitFor();
    await find(".pin-list summary").click();
    await find('[data-city="0"]').click();
    assert.match(await find(".flight-note").innerText(), /km/i);
    assert(await find(".connector").isHidden());
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await find("[data-motion]").click();
    await p.reload();
    await find("html.still").waitFor();
    await find("[data-preference]").click();
    await p.waitForFunction(
      () => !document.documentElement.classList.contains("still"),
    );
    await p.evaluate(() => scrollTo({ top: 420, behavior: "instant" }));
    await find(".connector:not([hidden])").waitFor();
    const first = await find(".connector path").getAttribute("d");
    await p.evaluate(() => scrollTo({ top: 455, behavior: "instant" }));
    await p.waitForTimeout(160);
    assert.notEqual(await find(".connector path").getAttribute("d"), first);
    console.log(
      "Filters, keyboard subject list, local preference, reduced motion, route morph passed",
    );
    for (const [w, h] of [
      [844, 390],
      [375, 812],
      [640, 450],
      [320, 740],
    ]) {
      await p.setViewportSize({ width: w, height: h });
      for (const route of [
        "/",
        "/uz/lab/reorder/",
        "/uz/profile/",
        "/uz/knowledge/",
        "/lab/forecast/",
        "/uz/work/",
      ]) {
        await go(route);
        await p.evaluate(() => document.fonts.ready);
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          route + w,
        );
      }
    }
    const fallback = await b.newPage({ viewport: { width: 390, height: 844 } });
    await fallback.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    await fallback.goto(base + "/");
    assert(await fallback.locator(".sphere .poster").isVisible());
    await fallback.locator(".pin-list summary").click();
    assert.equal(await fallback.locator("[data-city]:visible").count(), 9);
    await fallback.locator(".quick").click();
    await fallback.locator(".fast").waitFor();
    assert.deepEqual(errors, []);
    console.log(
      "Landscape and narrow reflow, 24 viewport checks, canvas fallback and profile passed. No console errors.",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
