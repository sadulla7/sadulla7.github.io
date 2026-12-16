// One scroll coordinate connects the projected flight to the printed aisle plan.
// All geometry stays in document flow. No intercepting wheel or touch events.
(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)"),
    key = "atlas.pause",
    html = document.documentElement;
  const pref = $("[data-preference]");
  let manual = false,
    paused = false,
    frame = 0,
    observer;
  try {
    manual = localStorage.getItem(key) === "yes";
  } catch {}
  scopeSetup();
  function scopeSetup() {
    window.atlasMotion = {
      userPaused: () => manual,
      toggle: () => {
        manual = !manual;
        try {
          localStorage.setItem(key, manual ? "yes" : "no");
        } catch {}
        apply();
      },
    };
    pref.onclick = window.atlasMotion.toggle;
  }
  const hero = $(".atlas"),
    paper = $(".sphere canvas"),
    track = $("#rail"),
    layer = $(".connector"),
    main = $("main");
  const covers = all(".projects .cover"),
    plot = $(".observation"),
    footer = $("footer");
  const clamp = (t) => Math.min(1, Math.max(0, t)),
    ease = (t) => ((t = clamp(t)), t * t * (3 - 2 * t));
  const target = [];
  if (track) {
    const size = track.getTotalLength();
    for (let i = 0; i <= 90; i++)
      target.push(track.getPointAtLength((size * i) / 90));
  }
  function apply() {
    paused = manual || reduce.matches;
    html.classList.toggle("still", paused);
    pref.hidden = false;
    pref.disabled = reduce.matches;
    pref.textContent = reduce.matches
      ? pref.dataset.system
      : manual
        ? pref.dataset.on
        : pref.dataset.off;
    window.dispatchEvent(new Event("atlasmotion"));
    render();
  }
  function transition() {
    if (!track) return;
    const box = paper.getBoundingClientRect(),
      anchor = main.getBoundingClientRect(),
      matrix = track.getScreenCTM();
    const short = innerWidth < 821;
    const range = short
      ? box.height * 1.5
      : Math.min(innerHeight * 1.2, box.height * 1.55);
    const t = clamp(
      (innerHeight * 0.51 - (box.top + box.height * 0.5)) / range,
    );
    const lines = hero.atlasTracks || [],
      i = Number(hero.dataset.flight ?? 2);
    const route = [lines[i], ...lines].find((a) => a && a.every(Boolean));
    if (
      paused ||
      scrollY <= 0 ||
      !route ||
      !hero.classList.contains("ready") ||
      !matrix ||
      t <= 0.01 ||
      t >= 0.84
    ) {
      layer.setAttribute("hidden", "");
      track.style.opacity = 1;
      return;
    }
    layer.removeAttribute("hidden");
    const end = ease((t - 0.53) / 0.27),
      fade = ease(t / 0.16) * (1 - ease((t - 0.8) / 0.04));
    layer.style.opacity = fade;
    track.style.opacity = 0.18 + 0.82 * end;
    layer.style.height = matrix.f + 410 * matrix.d - anchor.top + 50 + "px";
    const points = route.map((p, j) => {
      const src = [
        box.left + (p[0] / 680) * box.width,
        box.top + (p[1] / 610) * box.height,
      ];
      const dst = target[j].matrixTransform(matrix);
      // The leading endpoint releases first; the tail follows the same track.
      const mix = ease((t - 0.24 + (0.185 * j) / 90) / 0.55);
      let x =
        src[0] * (1 - mix) +
        dst.x * mix +
        Math.sin(mix * Math.PI) * (short ? 16 : 76);
      const y = src[1] * (1 - mix) + dst.y * mix;
      if (short) {
        const edge =
          ease((y - box.bottom + 86) / 87) *
          (1 - ease((y - matrix.f + 6) / Math.max(60, 125 * matrix.d)));
        x = x * (1 - edge) + (innerWidth - 9) * edge;
      }
      return [(x - anchor.left).toFixed(2), (y - anchor.top).toFixed(2)];
    });
    const path = layer.firstElementChild;
    path.setAttribute("d", "M" + points.join("L"));
    path.setAttribute(
      "stroke-width",
      Math.max(1.7, Math.abs(matrix.a) * 5) * (0.65 + 0.35 * end),
    );
    const dot = layer.lastElementChild,
      pt = points[Math.round(90 * ease((t - 0.05) / 0.72))];
    dot.setAttribute("cx", pt[0]);
    dot.setAttribute("cy", pt[1]);
  }
  function render() {
    frame = 0;
    transition();
    if (!hero) return;
    for (const box of covers) {
      const r = box.getBoundingClientRect();
      const amount =
        paused || !r.height || r.top > innerHeight + 20
          ? 1
          : ease(
              (innerHeight - r.top) /
                Math.min(r.height * 0.63, innerHeight * 0.36),
            );
      box.style.clipPath =
        amount >= 1
          ? "none"
          : "inset(0 " + (1 - amount) * 25 + "% " + (1 - amount) * 23 + "% 0)";
    }
    const progress =
      paused || plot.getBoundingClientRect().top > innerHeight + 20
        ? 1
        : ease(
            (innerHeight - plot.getBoundingClientRect().top) /
              Math.min(370, innerHeight * 0.48),
          );
    plot.style.setProperty("--draw", progress);
    footer.style.setProperty(
      "--coast",
      paused
        ? 1
        : ease((innerHeight - footer.getBoundingClientRect().top) / 350),
    );
  }
  function queue() {
    if (!frame && !paused && !document.hidden)
      frame = requestAnimationFrame(render);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    observer?.disconnect();
    removeEventListener("scroll", queue);
    removeEventListener("resize", queue);
  }
  function start() {
    stop();
    apply();
    if (!hero) return;
    observer = new ResizeObserver(queue);
    observer.observe(main);
    observer.observe(paper);
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
  }
  for (const a of all("[data-field]")) {
    const links = [a.dataset.field, ...a.dataset.links.split(" ")];
    const mark = () => {
      for (const b of all("[data-field]"))
        b.classList.toggle(
          "traced",
          links.includes(b.dataset.field) ||
            b.dataset.links.split(" ").includes(a.dataset.field),
        );
    };
    const clear = () =>
      all(".traced").forEach((b) => b.classList.remove("traced"));
    a.onfocus = mark;
    a.onmouseenter = mark;
    a.onblur = clear;
    a.onmouseleave = clear;
  }
  reduce.addEventListener("change", apply);
  document.addEventListener("visibilitychange", queue);
  addEventListener("pagehide", stop);
  addEventListener("pageshow", start);
  start();
})();
