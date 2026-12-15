// Orthographic route illustration. Coordinates are approximate, routes are illustrative.
(() => {
  const scene = document.querySelector(".atlas");
  if (!scene || !window.landBands) return;
  const paper = scene.querySelector("canvas"),
    ink = paper.getContext("2d");
  if (!ink) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const pause = scene.querySelector("[data-motion]");
  const accent = "#ff4921",
    dark = "#191b1b",
    rad = Math.PI / 180;
  const preset = [51, 23],
    tilt = -0.15;
  let [lon, lat] = preset,
    start = null,
    dirty = true,
    active = false,
    manual = false;
  let frame = 0,
    stamp = 0,
    seconds = 0,
    width = 0,
    scale = 1;
  const points = [];
  for (const [row, [la, count, ...spans]] of window.landBands.entries()) {
    for (let n = 0; n < spans.length; n += 2) {
      for (let i = spans[n]; i < spans[n + 1]; i++)
        points.push(vector(((i + (row % 2) * 0.5) * 360) / count - 180, la));
    }
  }
  // The first city is the origin. No network request or location access.
  const cities = [
    [69.24, 41.3],
    [13.4, 52.5],
    [139.7, 35.7],
    [103.8, 1.3],
    [55.3, 25.2],
    [2.35, 48.86],
    [31.2, 30],
    [116.4, 39.9],
    [-0.12, 51.5],
    [18.4, -33.9],
    [-74, 40.7],
    [-46.63, -23.55],
    [-118, 34],
    [151, -33.86],
    [37.6, 55.75],
    [-17.46, 14.71],
    [77.2, 28.6],
    [100.5, 13.75],
    [121.47, 31.23],
    [36.8, -1.3],
  ];
  const pins = cities.map((p) => vector(...p));
  const routes = [
    [0, 8, 0.28],
    [0, 2, 0.34],
    [0, 3, 0.32],
    [0, 4, 0.09],
    [0, 15, 0.34],
    [0, 10, 0.3],
    [0, 7, 0.1],
    [0, 9, 0.32],
    [3, 13, 0.19],
    [2, 12, 0.195],
    [8, 10, 0.11],
    [10, 11, 0.22],
    [11, 9, 0.23],
    [10, 12, 0.12],
    [12, 13, 0.34],
  ];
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
  const R = 246;
  const coords = ([x, y, z]) => [340 + x * R, 301 + y * R, z];
  let flights = [],
    origin,
    label;
  function renderBase() {
    dirty = false;
    const project = projection();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, 680, 610);
    ctx.save();
    ctx.translate(340, 301);
    // Subtle survey scale around the sphere
    dot(ctx, 0, 0, R + 29, null, "#27282935", 0.65);
    for (let i = 0; i < 180; i++) {
      const th = (i * Math.PI) / 90,
        t = Math.sin(th),
        u = Math.cos(th);
      const l = i % 15 === 0 ? 11 : i % 5 === 0 ? 6 : 2;
      path(
        [
          [t * 278, u * 278],
          [t * (278 + l), u * (278 + l)],
        ],
        i % 5 ? "#25272450" : "#25272495",
        0.85,
      );
    }
    ctx.rotate(-0.42);
    ctx.beginPath();
    ctx.ellipse(0, 0, 355, 137, 0, 0, Math.PI * 2);
    ctx.setLineDash([4, 5]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#16191575";
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    for (const x of [30, 650])
      for (const y of [55, 547]) {
        path(
          [
            [x - 5, y],
            [x + 5, y],
          ],
          "#25272395",
        );
        path(
          [
            [x, y - 5],
            [x, y + 5],
          ],
          "#25272395",
        );
      }
    const light = ctx.createRadialGradient(240, 177, 24, 302, 245, 320);
    light.addColorStop(0, "#f9f9f6");
    light.addColorStop(0.63, "#eeefec");
    light.addColorStop(0.86, "#e0e2df");
    light.addColorStop(1, "#bfc2bf");
    dot(ctx, 340, 301, R, light, "#292c2c50", 0.9);
    // A faint reverse hemisphere gives the globe depth when the oceans face forward.
    let bucket = Array.from({ length: 8 }, () => new Path2D());
    for (const pt of points) {
      const [x, y, z] = project(pt);
      const group =
        z < 0
          ? 0
          : Math.max(
              1,
              Math.min(7, Math.round(4.8 + 2 * x + 1.9 * y - 0.5 * (1 - z))),
            );
      const r = z < 0 ? 0.87 : 1.17 + 0.24 * z;
      const px = 340 + (z < 0 ? 0.982 : 1) * x * R,
        py = 301 + (z < 0 ? 0.982 : 1) * y * R;
      bucket[group].moveTo(px + r, py);
      bucket[group].arc(px, py, r, 0, Math.PI * 2);
    }
    const colors = [
      "#37393523",
      "#888a88",
      "#747573",
      "#595b59",
      "#454745",
      "#303231",
      "#222423",
      "#131514",
    ];
    bucket.forEach((group, i) => {
      ctx.fillStyle = colors[i];
      ctx.fill(group);
    });
    function grid(position) {
      let pts = [];
      for (let i = -180; i <= 180; i += 2) {
        const p = project(vector(...position(i)));
        pts.push(p[2] >= 0 ? coords(p) : null);
      }
      path(pts, "#27292830", 0.7);
    }
    for (let i = -75; i <= 75; i += 15) grid((n) => [n, i]);
    for (let i = 0; i < 180; i += 15) grid((n) => [i, n]);
    ctx.save();
    ctx.translate(340, 301);
    ctx.rotate(-0.42);
    ctx.beginPath();
    ctx.ellipse(0, 0, 355, 137, 0, 0, Math.PI);
    ctx.setLineDash([4, 5]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#14151470";
    ctx.stroke();
    ctx.setLineDash([]);
    for (const n of [0.53, 2.88])
      dot(ctx, 355 * Math.cos(n), 137 * Math.sin(n), 3.7, dark);
    ctx.restore();
    flights = links.map((l, i) => {
      const p = l.map((v) => {
        const t = project(v);
        if (t[2] < 0 && t[0] * t[0] + t[1] * t[1] < 1) return null;
        // Ease very high arcs toward the edge of the viewport.
        for (const [axis, m] of [
          [0, 1.31],
          [1, 1.12],
        ]) {
          let val = Math.abs(t[axis]);
          if (val > m)
            t[axis] =
              Math.sign(t[axis]) * (m + 0.052 * Math.tanh((val - m) / 0.052));
        }
        return coords(t);
      });
      path(p, i < 8 ? "#ff471cf2" : "#ff542dd4", i < 8 ? 1.85 : 1.4);
      return p;
    });
    origin = null;
    label = null;
    pins.forEach((v, i) => {
      const [x, y, z] = coords(project(v));
      if (z < 0) return;
      if (i === 0) {
        origin = [x, y];
        return;
      }
      if (!routes.some(([a, b]) => i === a || i === b)) return;
      dot(ctx, x, y, 5.5, accent, "#fff", 1.65);
      dot(ctx, x, y, 9.5, null, "#f6451a88", 0.85);
    });
    if (origin) {
      const [x, y] = origin;
      dot(ctx, x, y, 19, "#ff451b38", accent, 1.45);
      dot(ctx, x, y, 10, accent, "white", 2.6);
      dot(ctx, x, y, 3, "#fff");
      const side = x < 448 ? 1 : -1,
        endX = x + side * 70,
        endY = Math.max(31, y - 99);
      path(
        [
          [x + side * 7, y - 7],
          [x + side * 54, endY],
          [endX, endY],
        ],
        dark,
        1.4,
      );
      const font = width < 440 ? 18 : 14.5;
      const title = scene.dataset.origin;
      ctx.font = font + "px Mono,monospace";
      const w = ctx.measureText(title).width + 30,
        h = font + 15;
      const left = endX - (side < 0 ? w : 0);
      label = [left - 12, endY - h / 2 - 12, left + w + 12, endY + h / 2 + 12];
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.roundRect(left, endY - h / 2, w, h, 4);
      ctx.fill();
      ctx.fillStyle = "white";
      ctx.textBaseline = "middle";
      ctx.fillText(title, left + 15, endY + 0.6);
    }
  }
  function draw() {
    if (dirty) renderBase();
    ink.setTransform(1, 0, 0, 1, 0, 0);
    ink.clearRect(0, 0, paper.width, paper.height);
    ink.drawImage(base, 0, 0);
    ink.setTransform(scale, 0, 0, scale, 0, 0);
    flights.forEach((track, i) => {
      let t = (seconds / (8 + (i % 4)) + i * 0.387 + 0.31) % 1,
        at = track[Math.floor(90 * t)];
      if (!at || t < 0.06 || t > 0.94 || i % 3 === 2) return;
      const to = track[Math.floor(90 * t) + 1];
      if (!to) return;
      const k = (t * 90) % 1;
      const x = at[0] + (to[0] - at[0]) * k,
        y = at[1] + (to[1] - at[1]) * k;
      if (origin && Math.hypot(x - origin[0], y - origin[1]) < 34) return;
      if (label && x > label[0] && x < label[2] && y > label[1] && y < label[3])
        return;
      if (i === 1 || i === 7 || i === 9 || i === 11 || i === 5 || i === 0) {
        ink.save();
        ink.translate(x, y);
        ink.rotate(Math.atan2(to[1] - y, to[0] - x));
        const shape = new Path2D(
          "M13 0Q12 -2 8 -2H3L-4 -12H-6L-3 -2L-9 -1.4L-12 -5H-13L-12 0L-13 5H-12L-9 1.4L-3 2L-6 12H-4L3 2H8Q12 2 13 0",
        );
        ink.lineWidth = 2.5;
        ink.strokeStyle = "#fafaf6";
        ink.stroke(shape);
        ink.fillStyle = dark;
        ink.fill(shape);
        ink.restore();
      } else dot(ink, x, y, 3.4, accent, "white", 1.3);
    });
  }
  const paused = () => manual || reduce.matches;
  function tick(now) {
    frame = 0;
    if (!active || document.hidden) return;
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
    lon = x;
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
    if (key === "Home") position(...preset);
    else if (key === "ArrowLeft") position(lon - 23, lat);
    else if (key === "ArrowRight") position(lon + 23, lat);
    else if (key === "ArrowUp") position(lon, lat + 15);
    else if (key === "ArrowDown") position(lon, lat - 15);
    else return false;
    return true;
  }
  paper.addEventListener("keydown", (e) => {
    if (rotate(e.key)) e.preventDefault();
  });
  paper.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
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
    schedule();
  });
  scene
    .querySelectorAll("[data-rotate]")
    .forEach((b) => (b.onclick = () => rotate(b.dataset.rotate)));
  pause.onclick = () => {
    manual = !manual;
    motion();
  };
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
  scene.classList.add("ready");
})();
