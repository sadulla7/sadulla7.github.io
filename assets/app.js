(() => {
  const all = (sel) => Array.from(document.querySelectorAll(sel));
  const one = (sel) => document.querySelector(sel);
  document.documentElement.classList.add("js");
  const toggle = one(".mobile-toggle"),
    nav = one("#navigation");
  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? toggle.dataset.close : toggle.dataset.open,
    );
    nav.classList.toggle("visible", open);
  }
  toggle.onclick = () =>
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("visible")) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("focusin", (e) => {
    if (!e.target.closest("header")) setOpen(false);
  });
  toggle.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && !e.shiftKey && nav.classList.contains("visible")) {
      e.preventDefault();
      nav.querySelector("a").focus();
    }
  });
  matchMedia("(min-width:901px)").addEventListener("change", () =>
    setOpen(false),
  );
  const language = one("[data-switch]"),
    base = language.getAttribute("href");
  function localize() {
    language.href = base + location.hash;
  }
  localize();
  addEventListener("hashchange", localize);
  const links = all("nav [data-section]").filter((a) =>
    document.getElementById(a.dataset.section),
  );
  const chapters = all(".reader aside a");
  let scheduled = false;
  function select(items, match) {
    for (const a of items) {
      if (a === match) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  }
  function track() {
    scheduled = false;
    if (links.length) {
      const current = links.filter(
        (a) =>
          document.getElementById(a.dataset.section).getBoundingClientRect()
            .top <
          innerHeight * 0.35,
      );
      select(links, current.at(-1) || links[0]);
    }
    if (chapters.length)
      select(
        chapters,
        chapters
          .filter(
            (a) => one(a.hash).getBoundingClientRect().top < innerHeight * 0.35,
          )
          .at(-1),
      );
  }
  track();
  addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(track);
      }
    },
    { passive: true },
  );
  if (one("time")) {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tashkent",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const update = () => {
      one("time").hidden = false;
      one("time").textContent = clock.format(new Date());
    };
    update();
    setInterval(update, 15000);
  }
  const buttons = all("[data-view]");
  for (const b of buttons)
    b.onclick = () => {
      for (const item of buttons)
        item.setAttribute("aria-pressed", String(b === item));
      one(".projects").classList.toggle("compact", b.dataset.view === "list");
    };
  const metrics = all("[data-metric]");
  const plot = (index) => {
    all(".plot").forEach((el, i) => (el.hidden = i !== index));
    metrics.forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === index)),
    );
  };
  metrics.forEach((b, i) => (b.onclick = () => plot(i)));
  plot(0);
  const estimate = one(".estimate");
  if (estimate) {
    const price = one("#price");
    const low = Number(estimate.dataset.low),
      high = Number(estimate.dataset.high);
    function score(value) {
      const a = Math.abs(value - low),
        b = Math.abs(value - high);
      return [(a + b) / 2, Math.hypot(a, b) / Math.SQRT2];
    }
    // The plot and the exact numeric readout use the same pair of observations.
    const span = high - low;
    const y = (error) => 150 - (error * 80) / span;
    const x = (value) => (160 * (value - low + span)) / span;
    for (const [index, curve] of all(
      ".error-lines path.mae,.error-lines path.rms",
    ).entries()) {
      const line = Array.from({ length: 121 }, (_, i) => {
        const value = low - span + (3 * span * i) / 120;
        return (i ? "L" : "M") + x(value) + " " + y(score(value)[1 - index]);
      });
      curve.setAttribute("d", line.join(" "));
    }
    function measure() {
      const value = price.valueAsNumber;

      one("#price-value").value = "$" + value;
      price.setAttribute("aria-valuetext", "$" + value);
      const scores = score(value);
      one(".marker").setAttribute("transform", "translate(" + x(value) + " 0)");
      one("circle.mae").setAttribute("cy", y(scores[0]));
      one("circle.rms").setAttribute("cy", y(scores[1]));
      all(".score strong").forEach(
        (el, i) => (el.textContent = "$" + scores[i].toFixed(2)),
      );
    }
    price.addEventListener("input", measure);
    measure();
  }
})();
