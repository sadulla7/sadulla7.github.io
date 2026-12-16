const { chromium } = require("playwright");
const fs = require("node:fs"),
  zlib = require("node:zlib"),
  path = require("node:path");
const root = process.env.TEST_URL || "http://127.0.0.1:4173";
(async () => {
  const browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  );
  try {
    const results = [];
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      const p = await browser.newPage({
        viewport: { width, height },
        isMobile: width < 600,
        hasTouch: width < 600,
        deviceScaleFactor: 1,
      });
      await p.addInitScript(() => {
        window.metrics = { lcp: 0, cls: 0, longest: 0 };
        for (const type of [
          "largest-contentful-paint",
          "layout-shift",
          "longtask",
        ]) {
          if (PerformanceObserver.supportedEntryTypes.includes(type))
            new PerformanceObserver((list) =>
              list.getEntries().forEach((e) => {
                if (type === "layout-shift" && !e.hadRecentInput)
                  metrics.cls += e.value;
                if (type === "largest-contentful-paint")
                  metrics.lcp = e.startTime;
                if (type === "longtask")
                  metrics.longest = Math.max(metrics.longest, e.duration);
              }),
            ).observe({ type, buffered: true });
        }
      });
      await p.goto(root + "/");
      await p.waitForSelector(".atlas.ready");
      await p.waitForTimeout(1150);
      const stats = await p.evaluate(() => {
        const res = performance.getEntriesByType("resource");
        const media = res.filter((r) =>
          /\.(webp|png|woff2|jpg|svg)$/.test(r.name),
        );
        const visible = media.filter((r) =>
          /globe|grain|relief|fonts|favicon/.test(r.name),
        );
        const sum = (items) =>
          Math.ceil(items.reduce((s, r) => s + r.transferSize, 0) / 1024);
        return {
          firstViewportKiB: sum(visible),
          totalMediaRequestsKiB: sum(media),
          assets: media.map((r) => new URL(r.name).pathname),
          js: res
            .filter((r) => r.name.endsWith(".js"))
            .map((r) => new URL(r.name).pathname),
        };
      });
      stats.jsGzipKiB = Math.ceil(
        stats.js.reduce(
          (s, n) =>
            s +
            zlib.gzipSync(fs.readFileSync(path.join(__dirname, "..", n)))
              .length,
          0,
        ) / 1024,
      );
      let frames = await p.evaluate(async () => {
        const start = performance.now(),
          intervals = [];
        let t = start;
        await new Promise((resolve) => {
          function step(now) {
            if (now > t) intervals.push(now - t);
            t = now;
            const dur = (now - start) / 3300;
            scrollTo({
              top: Math.min(1, dur) * document.querySelector(".work").offsetTop,
              behavior: "instant",
            });
            dur < 1 ? requestAnimationFrame(step) : resolve();
          }
          requestAnimationFrame(step);
        });
        return intervals;
      });
      const timings = await p.evaluate(async () => {
        const x = document.querySelector("input[type=range]");
        x.scrollIntoView({ behavior: "instant", block: "center" });
        const times = [];
        for (let i = 0; i < 10; i++) {
          const t = performance.now();
          x.value = 20 + i * 10;
          x.dispatchEvent(new Event("input"));
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
          times.push(performance.now() - t);
        }
        return {
          ...window.metrics,
          twoFrameResponseMs: Math.round(times.sort((a, b) => a - b)[5]),
        };
      });
      frames = frames.sort((a, b) => a - b);
      const summary = {
        width,
        height,
        ...stats,
        ...timings,
        frames: frames.length,
        p95FrameMs: Math.round(frames[Math.floor(frames.length * 0.95)]),
        stallsOver50: frames.filter((t) => t > 50).length,
      };
      results.push(summary);
      await p.close();
    }
    console.log(
      JSON.stringify({ browser: browser.version(), results }, null, 2),
    );
  } finally {
    await browser.close();
  }
})();
