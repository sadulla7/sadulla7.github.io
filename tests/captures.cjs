const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
  });
  try {
    const dir = "test-results/g3/",
      fs = require("node:fs");
    fs.mkdirSync(dir, { recursive: true });
    const errors = [];
    for (const [width, height, dpr] of [
      [1440, 900, 1],
      [390, 844, 2],
      [320, 700, 1],
      [375, 812, 1],
      [768, 1024, 1],
      [1024, 768, 1],
      [1280, 850, 1],
    ]) {
      const p = await b.newPage({
        viewport: { width, height },
        deviceScaleFactor: dpr,
        isMobile: width < 768,
        hasTouch: width <= 768,
        reducedMotion: "reduce",
      });
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      p.on("pageerror", (e) => errors.push(e.message));
      const go = async (path) => {
        await p.goto((process.env.TEST_URL || "http://127.0.0.1:4173") + path);
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = "eager";
              return i.decode();
            }),
          );
        });
        await p.waitForTimeout(300);
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        );
      };
      const shot = async (n, fullPage = false) =>
        p.screenshot({
          type: "jpeg",
          quality: 91,
          fullPage,
          path: dir + width + "-" + n + ".jpg",
        });
      await go("/");
      await shot("home");
      if (width === 390 || width === 1440) {
        await shot("full", true);
        await go("/uz/");
        await shot("uz");
        await go("/uz/knowledge/");
        await shot("knowledge", true);
        await go("/profile/");
        await shot("profile", true);
        await go("/projects/warehouse-digital-twin/");
        await shot("project", true);
        await go("/uz/lab/reorder/");
        await shot("uz-model", true);
      }
      if (width === 1280) {
        await p
          .locator(".bridge")
          .evaluate((el) =>
            scrollTo({
              top: el.getBoundingClientRect().top + scrollY - 90,
              behavior: "instant",
            }),
          );
        await p.waitForTimeout(250);
        await shot("bridge");
        for (const slug of ["reorder", "routes", "forecast"]) {
          await go("/lab/" + slug + "/");
          await shot(slug);
        }
        const cdp = await p.context().newCDPSession(p);
        for (const url of [
          "/",
          "/uz/profile/",
          "/uz/lab/reorder/",
          "/work/",
          "/uz/knowledge/",
        ]) {
          await p.setViewportSize({ width: 1280, height: 900 });
          await go(url);
          await cdp.send("Emulation.setPageScaleFactor", {
            pageScaleFactor: 2,
          });
          assert.equal(await p.evaluate(() => visualViewport.scale), 2);
          await cdp.send("Emulation.setPageScaleFactor", {
            pageScaleFactor: 1,
          });
          await p.setViewportSize({ width: 640, height: 450 });
          await p.waitForTimeout(180);
          assert(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth + 1,
            ),
          );
          await p.locator(".atlas-key").press("Enter");
          await p.locator("#contents").waitFor();
          await p.keyboard.press("Escape");
          await p.waitForFunction(() =>
            document.activeElement.matches(".atlas-key"),
          );
          console.log(
            "200% visual viewport, 640x450 layout and focus return OK",
            url,
          );
        }
      } else if (width !== 1440 && width !== 390) {
        await go("/uz/lab/routes/");
        await shot("uz-routes", true);
      }
      console.log(width, height, dpr, "OK");
      await p.close();
    }
    assert.deepEqual(errors, []);
    console.log("All images decoded. No console errors.");
  } finally {
    await b.close();
  }
})();
