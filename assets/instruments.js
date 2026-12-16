// The static generator and browser render the same values and diagrams.
(function (scope) {
  const { limits, reorder, forecast, roads, shortest } = scope.atlasModels;
  function instrument(id, lang, args = []) {
    const l = (a, b) => (lang === "uz" ? b : a);
    const fmt = (v) =>
      v == null ? "—" : v.toLocaleString(lang, { maximumFractionDigits: 2 });
    const table = (head, rows) =>
      `<table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
        .map(
          (row) =>
            `<tr><th scope="row">${row[0]}</th>${row
              .slice(1)
              .map((v) => `<td>${v}</td>`)
              .join("")}</tr>`,
        )
        .join("")}</tbody></table>`;
    if (id === "reorder") {
      const { d, L, ss, lead, rop } = reorder(...args);
      const pct = (lead * 100) / rop;
      const units = l("units", "dona"),
        a = l("Lead-time demand", "Kutish davridagi talab"),
        b = l("Safety stock", "Ehtiyot zaxirasi");
      const trigger = l(
        "Reorder when inventory position is at or below",
        "Zaxira pozitsiyasi",
      );
      return {
        visual: `<div class="sum"><span class="mono">${l("Reorder point", "Buyurtma nuqtasi")}</span><strong data-total="${rop}">${fmt(rop)}</strong> ${units}</div>
 <div class="bands" aria-hidden="true"><i style="width:${pct}%" data-val="${lead}"></i><i style="width:${100 - pct}%" data-val="${ss}"></i></div>
 <div class="legend"><span>${a} · ${fmt(lead)}</span><span>${b} · ${fmt(ss)}</span></div>`,
        result:
          lang === "uz"
            ? `${trigger} ${fmt(rop)} donaga teng yoki undan kam bo‘lsa, buyurtma bering.`
            : `${trigger} ${fmt(rop)} ${units}.`,
        calc: `${d} × ${L} + ${ss} = ${fmt(rop)}`,
        table: table(
          [l("Component", "Tarkib"), units],
          [
            [a, fmt(lead)],
            [b, fmt(ss)],
            ["ROP", fmt(rop)],
          ],
        ),
      };
    }
    if (id === "forecast") {
      const z = forecast(undefined, args[0]),
        labels = [
          l("Month", "Oy"),
          l("Actual", "Kuzatuv"),
          l("Last value", "Oxirgi qiymat"),
          l("Average", "O‘rtacha"),
        ];
      const X = (i) => 45 + i * 28,
        Y = (v) => 260 - (v - 60) * 2.55;
      let grid = [60, 80, 100, 120, 140]
        .map(
          (v) =>
            `<path d="M40 ${Y(v)}h490" stroke="#565851"/><text x="4" y="${Y(v) + 4}">${v}</text>`,
        )
        .join("");
      const paths = ["actual", "naive", "average"]
        .map((field, j) => {
          const pts = z.rows.flatMap((r, i) =>
            j && !r.evaluate ? [] : [[X(i), Y(r[field])]],
          );
          return `<g stroke="${["#efeee8", "#ff6d3d", "#c5bd85"][j]}"><path stroke-width="${j ? 3 : 2}" d="M${pts.join("L")}" fill="none" stroke-dasharray="${["none", "7 3", "2 3"][j]}"/>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>`;
        })
        .join("");
      const visual = `<div class="legend trend">${labels
        .slice(1)
        .map((t) => `<span>${t}</span>`)
        .join(
          "",
        )}</div><svg viewBox="0 0 545 300" aria-hidden="true"><g fill="#eee" font-size="15"><rect x="367" y="31" width="163" height="230" fill="#383832"/>${grid}<text x="374" y="22">${l("Test", "Sinov")}</text>${z.rows.map((r, i) => `<text x="${X(i) - 7}" y="284">${i + 1}</text>`).join("")}</g>${paths}</svg>`;
      return {
        visual,
        result: `MAE · ${labels[2]} ${fmt(z.naive)} / ${labels[3]} ${fmt(z.average)} · n = ${z.n}`,
        calc: l(
          "MAE = Σ |actual − forecast| / n",
          "MAE = Σ |kuzatuv − prognoz| / n",
        ),
        table: table(
          labels,
          z.rows.map((r) => [r.month, r.actual, fmt(r.naive), fmt(r.average)]),
        ),
      };
    }
    const [from = "A", to = "C", blocked = "", unit = "km"] = args;
    const paths = ["km", "min"].map((m) => shortest(from, to, blocked, m)),
      path = paths[unit === "km" ? 0 : 1];
    const nodes = {
      A: [46, 165],
      B: [165, 55],
      C: [195, 255],
      D: [310, 65],
      E: [380, 224],
      F: [503, 138],
    };
    const no = l("No route", "Yo‘l yopiq");
    const summary = (p) =>
      p
        ? `${p.path.join(" → ")} · ${p.km} km / ${p.min} ${l("min", "daq.")}`
        : no;
    const graphic = roads
      .map(([a, b, km, min]) => {
        const [x, y] = nodes[a],
          [u, v] = nodes[b];
        const off = blocked === a + b,
          route = path?.path.join("") || "";
        const take = route.includes(a + b) || route.includes(b + a);
        return `<path d="M${x} ${y}L${u} ${v}" stroke="${take ? "#ff6037" : "#aaa"}" stroke-width="${take ? 5 : 1.5}" stroke-dasharray="${off ? "5 7" : "none"}"/><g transform="translate(${(x + u) / 2} ${(y + v) / 2})"><rect x="-16" y="-14" width="32" height="28" fill="#242523"/><text y="6" fill="white">${off ? "×" : unit === "km" ? km : min}</text></g>`;
      })
      .join("");
    return {
      visual: `<span class="mono">${unit === "km" ? l("Distance · km", "Masofa · km") : l("Time · min", "Vaqt · daq.")}</span><svg aria-hidden="true" viewBox="0 0 550 300" font-size="19" text-anchor="middle">${graphic}${Object.entries(
        nodes,
      )
        .map(
          ([key, [x, y]]) =>
            `<g transform="translate(${x} ${y})"><circle r="21" fill="${path?.path.includes(key) ? "#ff6037" : "#edece4"}"/><text fill="#171915" y="6">${key}</text></g>`,
        )
        .join("")}</svg>`,
      result: summary(path),
      calc: `${l("Shortest", "Eng qisqa")} · ${summary(paths[0])}<br>${l("Fastest", "Eng tez")} · ${summary(paths[1])}`,
      table: table(
        [l("Road", "Yo‘l"), "km", l("min", "daq.")],
        roads.map(([a, b, km, min]) => [
          a + "–" + b + (blocked === a + b ? " ×" : ""),
          km,
          min,
        ]),
      ),
    };
  }
  scope.instrument = instrument;
  if (typeof document === "undefined") return;
  for (const root of document.querySelectorAll("[data-study]")) {
    const id = root.dataset.study,
      form = root.querySelector("form"),
      find = (s) => root.querySelector(s);
    const sliders = [...form.querySelectorAll("input[type=range]")],
      nums = [...form.querySelectorAll("input[type=number]")];
    // Only predefined demo values enter shareable URLs. Search text stays local.
    const fields =
      id === "routes" ? [...form.querySelectorAll("select")] : sliders;
    const linkable =
      window === window.top &&
      !!root.closest(".paper-lab") &&
      location.protocol.startsWith("http");
    const original = fields.map((e) => e.value).join(",");
    const switchLink = document.querySelector("[data-switch]");
    if (linkable) {
      const saved = new URL(location.href).searchParams
        .get("values")
        ?.split(",");
      if (saved?.length === fields.length)
        fields.forEach((el, i) => {
          if (id === "routes") {
            if ([...el.options].some((op) => op.value === saved[i]))
              el.value = saved[i];
          } else
            el.value = nums[i].value = scope.atlasModels.bounded(
              saved[i],
              id === "forecast" ? [2, 6, 1, 3] : limits[i],
            );
        });
    }
    function update() {
      const values =
        id === "routes"
          ? [...form.querySelectorAll("select")].map((a) => a.value)
          : sliders.map((a) => Number(a.value));
      if (linkable) {
        const url = new URL(location.href),
          lang = new URL(switchLink.href);
        for (const u of [url, lang]) {
          if (values.join(",") === original) u.searchParams.delete("values");
          else u.searchParams.set("values", values.join(","));
        }
        if (location.href !== url.href)
          history.replaceState(history.state, "", url);
        switchLink.href = lang.href;
      }
      const data = instrument(id, document.documentElement.lang, values);
      find("[data-graphic]").innerHTML = data.visual;
      find("[data-answer]").textContent = data.result;
      find("[data-calc]").innerHTML = data.calc;
      if (find("[data-table]")) find("[data-table]").innerHTML = data.table;
    }
    sliders.forEach((s, i) => {
      const n = nums[i];
      s.oninput = () => {
        n.value = s.value;
        update();
      };
      n.oninput = () => {
        if (n.validity.valid && n.value !== "") {
          s.value = n.value;
          update();
        }
      };
      const commit = () => {
        s.value = n.value = scope.atlasModels.bounded(
          n.value,
          id === "forecast" ? [2, 6, 1, 3] : limits[i],
        );
        update();
      };
      n.onblur = commit;
      n.onchange = commit;
      n.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          commit();
        }
      };
    });
    form.onsubmit = (e) => e.preventDefault();
    form.onreset = () => requestAnimationFrame(update);
    form.querySelectorAll("select").forEach((a) => (a.onchange = update));
    update();
  }
})(globalThis);
