// Orthographic route illustration. Coordinates are approximate, routes are illustrative.
(() => {
  const scene = document.querySelector(".atlas");
  if (!scene || !window.createSurface) return;
  const paper = scene.querySelector("canvas"),
    ink = paper.getContext("2d");
  if (!ink) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const pause = scene.querySelector("[data-motion]");
  const accent = "#ff4921",
    dark = "#191b1b",
    rad = Math.PI / 180;
  const preset = [50, 23],
    tilt = -0.21;
  let [lon, lat] = preset,
    start = null,
    dirty = true,
    active = false,
    manual = window.atlasMotion?.userPaused() || false;
  let frame = 0,
    stamp = 0,
    seconds = 0,
    width = 0,
    scale = 1;
  // Routes are visual examples. Distances are computed from approximate city centres.
  const locations = JSON.parse(scene.dataset.places);
  const pins = locations.map(([x, y]) => vector(x, y));
  const routes = locations.slice(1).map((place, i) => [0, i + 1, place[3]]);
  const nodes = Array.from(scene.querySelectorAll("[data-place]"));
  const callout = scene.querySelector(".flight-note");
  const layer = scene.querySelector("[data-layer]");
  let focus = -1,
    surface,
    mode = "charcoal",
    settled = true;
  function readPin(i) {
    if (i === focus) return;
    focus = i;
    if (i >= 0) scene.dataset.flight = String(i);
    if (i < 0) {
      callout.hidden = true;
    } else {
      let dotProduct = pins[0].reduce(
        (sum, num, k) => sum + num * pins[i + 1][k],
        0,
      );
      const distance = Math.round(
        6371 * Math.acos(Math.min(1, Math.max(-1, dotProduct))),
      );
      callout.hidden = false;
      callout.querySelector("strong").textContent = locations[i + 1][2];
      callout.querySelector("span").textContent =
        "≈ " + distance.toLocaleString(document.documentElement.lang) + " km";
    }
    nodes.forEach((node, k) =>
      node.setAttribute("aria-pressed", String(k === i)),
    );
    repaint();
  }
  nodes.forEach((node, i) => {
    node.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") readPin(i);
    });
    node.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse" && document.activeElement !== node)
        readPin(-1);
    });
    node.addEventListener("focus", () => readPin(i));
    node.addEventListener("blur", () => readPin(-1));
    node.addEventListener("click", () => readPin(i));
    node.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        readPin(-1);
        paper.focus({ preventScroll: true });
      }
    });
  });
  layer.onclick = () => {
    mode = mode === "ivory" ? "charcoal" : "ivory";
    layer.setAttribute("aria-pressed", String(mode === "charcoal"));
    repaint();
  };
  const map = scene.querySelector(".heightmap");
  async function texture() {
    try {
      await map.decode();
      surface = window.createSurface(map);
      dirty = true;
      draw();
      scene.classList.add("ready");
      scene
        .querySelectorAll("[data-city]")
        .forEach((n) => (n.disabled = false));
      dispatchEvent(new Event("resize"));
      repaint();
    } catch {
      // The static cover still communicates the origin with no canvas or image decoding.
      scene.classList.remove("ready");
    }
  }
  texture();
  const links = routes.map(([a, b, lift]) =>
    Array.from({ length: 91 }, (_, i) => {
      const t = i / 90,
        v = pins[a].map((c, k) => c * (1 - t) + pins[b][k] * t);
      const r = (1 + lift * Math.sin(Math.PI * t)) / Math.hypot(...v);
      return v.map((c) => c * r);
    }),
  );
  const base = document.createElement("canvas"),
    ctx = base.getContext("2d");
  function vector(x, y) {
    return [
      Math.cos(y * rad) * Math.sin(x * rad),
      Math.sin(y * rad),
      Math.cos(y * rad) * Math.cos(x * rad),
    ];
  }
  function projection() {
    const a = Math.sin(lon * rad),
      b = Math.cos(lon * rad),
      c = Math.sin(lat * rad),
      d = Math.cos(lat * rad);
    const s = Math.sin(tilt),
      k = Math.cos(tilt);
    return ([i, j, h]) => {
      const x = b * i - a * h,
        z = a * i + b * h,
        y = c * z - d * j;
      return [x * k - y * s, x * s + y * k, d * z + c * j];
    };
  }
  const dot = (g, x, y, r, fill, stroke, line = 1) => {
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = line;
      g.stroke();
    }
  };
  const path = (pts, color, w = 1, dash = []) => {
    ctx.beginPath();
    let pen = false;
    for (const p of pts) {
      if (!p) {
        pen = false;
        continue;
      }
      pen ? ctx.lineTo(...p) : ctx.moveTo(...p);
      pen = true;
    }
    ctx.lineWidth = w;
    ctx.strokeStyle = color;
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  };
  const R = 242;
  const coords = ([x, y, z]) => [340 + x * R, 301 + y * R, z];
  let flights = [],
    origin,
    label;
  function renderBase() {
    dirty = false;
    const project = projection();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, 680, 610);
    // Registration marks sit outside the physical globe.
    const night = mode === "charcoal";
    ctx.save();
    ctx.translate(340, 301);
    dot(ctx, 0, 0, R + 28, null, "#29261e36", 0.7);
    for (let i = 0; i < 180; i++) {
      let t = (Math.PI * i) / 90,
        a = Math.sin(t),
        b = Math.cos(t);
      let len = i % 15 === 0 ? 9 : i % 5 === 0 ? 5 : 1.7;
      path(
        [
          [a * (R + 30), b * (R + 30)],
          [a * (R + 30 + len), b * (R + 30 + len)],
        ],
        i % 5 ? "#312e223d" : "#312e2290",
        0.81,
      );
    }
    function orbit(inclination, height, front) {
      ctx.save();
      ctx.rotate(inclination);
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        351,
        height,
        0,
        front ? 0 : Math.PI,
        front ? Math.PI : 2 * Math.PI,
      );
      ctx.lineWidth = 0.76;
      ctx.setLineDash(inclination > 0 ? [2.8, 4.6] : []);
      ctx.strokeStyle = front
        ? night
          ? "#9d967d9c"
          : "#4943377a"
        : "#49433777";
      ctx.stroke();
      if (front && inclination < 0)
        for (const a of [3.04, 0.3])
          dot(ctx, 351 * Math.cos(a), height * Math.sin(a), 3.35, dark);
      if (!front && inclination > 0)
        dot(ctx, 351 * Math.cos(3.42), height * Math.sin(3.42), 2.2, dark);
      ctx.restore();
    }
    orbit(-0.44, 102, false);
    orbit(0.41, 115, false);
    ctx.restore();
    if (!surface) return;
    const tile = surface(
      settled
        ? Math.floor(Math.min(950, 2 * R * scale))
        : Math.min(440, Math.round(R * 2 * scale)),
      lon,
      lat,
      tilt,
      mode,
    );
    ctx.drawImage(tile, 340 - R, 301 - R, 2 * R, 2 * R);
    dot(ctx, 340, 301, R, null, "#2827203b", 0.8);
    function grid(position) {
      let pts = [];
      for (let i = -180; i <= 180; i += 2) {
        const p = project(vector(...position(i)));
        pts.push(p[2] >= 0 ? coords(p) : null);
      }
      path(pts, night ? "#f8f3db34" : "#201d1360", 0.54, [1.8, 2.6]);
    }
    for (let i = -75; i <= 75; i += 15) grid((n) => [n, i]);
    for (let i = 0; i < 180; i += 15) grid((n) => [i, n]);
    ctx.save();
    ctx.translate(340, 301);
    orbit(-0.44, 102, true);
    orbit(0.41, 115, true);
    ctx.restore();
    flights = links.map((l, i) => {
      const projected = l.map((v) => project(v));
      const p = projected.map((t, k) => {
        if (t[2] < 0 && t[0] * t[0] + t[1] * t[1] < 1) return null;
        const xy = coords(t);
        // Slightly fan out the routes so that nearby paths remain distinguishable.
        const bow =
          Math.sin((Math.PI * k) / 90) * Math.max(0, Math.min(1, t[2] * 2));
        xy[0] += locations[i + 1][4] * bow;
        xy[1] += locations[i + 1][5] * bow;
        return xy;
      });
      const faded = focus >= 0 && focus !== i;
      const primary = focus === i;
      ctx.save();
      ctx.globalAlpha = faded ? 0.22 : 1;
      ctx.shadowColor = night ? "#ff5a277d" : "#160c013d";
      ctx.shadowBlur = night ? 7 : 4;
      ctx.shadowOffsetY = night ? 0 : 3;
      path(p, night ? "#ff5525" : "#f1441b", primary ? 2.7 : 1.8);
      ctx.restore();
      return p;
    });
    scene.atlasTracks = flights;
    origin = null;
    label = null;
    pins.forEach((v, i) => {
      const [x, y, z] = coords(project(v));
      if (i !== 0) {
        let node = nodes[i - 1];
        node.hidden = z < 0.035;
        if (node.hidden) return;
        node.style.left = x / 6.8 + "%";
        node.style.top = y / 6.1 + "%";
        const selected = focus === i - 1;
        if (selected) dot(ctx, x, y, 16, "#ff4b1250", accent, 1);
        dot(ctx, x, y, selected ? 7.5 : 5.3, accent, "#fff6e6", 1.65);
        dot(ctx, x, y, 9.5, null, "#fa471d9c", 0.8);
      } else if (z > 0) origin = [x, y];
    });
    if (origin) {
      const [x, y] = origin;
      const side = x < 424 ? 1 : -1,
        endX = x + side * 91,
        endY = Math.max(30, y - 111);
      const font = width < 460 ? 17 : 13.4;
      ctx.font = font + "px Mono,monospace";
      const title = scene.dataset.origin;
      const w = ctx.measureText(title).width + 39,
        h = font + 17,
        left = endX - (side < 0 ? w : 0);
      path(
        [
          [x, y],
          [x + side * 67, endY],
          [endX, endY],
        ],
        night ? "#ffece2" : "#282721",
        1.2,
      );
      label = [left - 10, endY - h / 2 - 11, left + w + 10, endY + h / 2 + 11];
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.roundRect(left, endY - h / 2, w, h, h / 2);
      ctx.fill();
      dot(ctx, left + 14, endY, 3.8, accent);
      ctx.fillStyle = "#fffdf6";
      ctx.textBaseline = "middle";
      ctx.fillText(title, left + 25, endY + 0.4);
      dot(ctx, x, y, 18, "#ff401d40", accent, 1.45);
      dot(ctx, x, y, 10, accent, "#fffaf1", 2.4);
      dot(ctx, x, y, 3, "#fff");
    }
  }
  const plane = new Path2D(
    "M13 0Q12 -2 8 -2H3L-4 -12H-6L-3 -2L-9 -1.4L-12 -5H-13L-12 0L-13 5H-12L-9 1.4L-3 2L-6 12H-4L3 2H8Q12 2 13 0",
  );
  function draw() {
    if (dirty) renderBase();
    ink.setTransform(1, 0, 0, 1, 0, 0);
    ink.clearRect(0, 0, paper.width, paper.height);
    ink.drawImage(base, 0, 0);
    ink.setTransform(scale, 0, 0, scale, 0, 0);
    flights.forEach((track, i) => {
      let t = (seconds / (8 + (i % 4)) + i * 0.387 + 0.31) % 1,
        at = track[Math.floor(90 * t)];
      if (!at || t < 0.065 || t > 0.94 || (focus >= 0 && focus !== i)) return;
      const to = track[Math.floor(90 * t) + 1];
      if (!to) return;
      const k = (t * 90) % 1;
      const x = at[0] + (to[0] - at[0]) * k,
        y = at[1] + (to[1] - at[1]) * k;
      if (origin && Math.hypot(x - origin[0], y - origin[1]) < 34) return;
      if (label && x > label[0] && x < label[2] && y > label[1] && y < label[3])
        return;
      if (i === 0 || i === 4 || i === 6 || i === focus) {
        ink.save();
        ink.translate(x, y);
        ink.rotate(Math.atan2(to[1] - y, to[0] - x));
        const shape = plane;
        ink.lineWidth = 2;
        ink.strokeStyle = "#fafaf6";
        ink.stroke(shape);
        ink.fillStyle = mode === "charcoal" ? "#ff5322" : dark;
        ink.fill(shape);
        ink.restore();
      } else dot(ink, x, y, 3.4, accent, "white", 1.3);
    });
  }
  const paused = () => manual || reduce.matches;
  function tick(now) {
    frame = 0;
    if (!active || document.hidden || !surface) return;
    if (now - stamp > 40 || dirty) {
      if (!paused() && !start) seconds += Math.min(0.06, (now - stamp) / 1000);
      stamp = now;
      draw();
    }
    if (!paused() && !start) schedule();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function repaint() {
    dirty = true;
    schedule();
  }
  function resize() {
    width = paper.clientWidth;
    if (!width) return;
    scale =
      Math.min(width * Math.min(devicePixelRatio * 1.25, 2.25), 1450) / 680;
    paper.width = base.width = Math.round(680 * scale);
    paper.height = base.height = Math.round(610 * scale);
    repaint();
  }
  function position(x, y) {
    readPin(-1);
    settled = !start;
    lon = (((x % 360) + 540) % 360) - 180;
    lat = Math.max(-70, Math.min(70, y));
    repaint();
  }
  function motion() {
    pause.setAttribute(
      "aria-label",
      paused() ? pause.dataset.start : pause.dataset.stop,
    );
    pause.title = pause.getAttribute("aria-label");
    pause.classList.toggle("paused", paused());
    pause.hidden = reduce.matches;
    repaint();
  }
  function rotate(key) {
    if (key === "Home") {
      delete scene.dataset.flight;
      position(...preset);
    } else if (key === "ArrowLeft") position(lon - 23, lat);
    else if (key === "ArrowRight") position(lon + 23, lat);
    else if (key === "ArrowUp") position(lon, lat + 15);
    else if (key === "ArrowDown") position(lon, lat - 15);
    else return false;
    return true;
  }
  paper.addEventListener("keydown", (e) => {
    if (e.key === "Escape") readPin(-1);
    if (rotate(e.key)) e.preventDefault();
  });
  paper.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    readPin(-1);
    paper.setPointerCapture(e.pointerId);
    start = { x: e.clientX, y: e.clientY, lon, lat };
  });
  paper.addEventListener("pointermove", (e) => {
    if (!start || !paper.hasPointerCapture(e.pointerId)) return;
    position(
      start.lon - ((e.clientX - start.x) * 164) / width,
      start.lat + ((e.clientY - start.y) * 122) / width,
    );
  });
  paper.addEventListener("lostpointercapture", () => {
    start = null;
    settled = true;
    repaint();
  });
  scene
    .querySelectorAll("[data-rotate]")
    .forEach((b) => (b.onclick = () => rotate(b.dataset.rotate)));
  pause.onclick = () => {
    if (window.atlasMotion) window.atlasMotion.toggle();
    else {
      manual = !manual;
      motion();
    }
  };
  addEventListener("atlasmotion", () => {
    manual = window.atlasMotion.userPaused();
    motion();
  });
  scene.querySelectorAll("[data-city]").forEach(
    (node, i) =>
      (node.onclick = () => {
        const [x, y] = locations[i + 1];
        if (nodes[i].hidden) position(x, y);
        scene.querySelector("details").open = false;
        paper.focus({ preventScroll: true });
        readPin(i);
      }),
  );
  reduce.addEventListener("change", motion);
  document.addEventListener("visibilitychange", schedule);
  new ResizeObserver(resize).observe(paper);
  new IntersectionObserver(([e]) => {
    active = e.isIntersecting;
    schedule();
  }).observe(paper);
  document.fonts.ready.then(repaint);
  resize();
  motion();
  draw();
})();
