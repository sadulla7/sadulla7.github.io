(() => {
  const { walk, optimise, stock, market } = globalThis.atlasModels;
  const l = (a, b) => (document.documentElement.lang === "en" ? a : b);
  const line = (d, color = "#ebe9de", size = 1) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${size}"/>`;
  const dot = (x, y, color, r = 4) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const text = (x, y, v) =>
    `<text x="${x}" y="${y}" fill="white" text-anchor="middle" font-size="14">${v}</text>`;
  const hot = "#ff6036",
    grid = Array.from({ length: 6 }, (_, i) =>
      line("M35 " + (30 + i * 40) + "h445", "#44443f"),
    ).join("");
  for (const root of document.querySelectorAll(".experiment")) {
    const get = (k) => root.querySelector(k),
      all = (k) => [...root.querySelectorAll(k)];
    const info = get(".measure"),
      desc = get("[data-values]"),
      plot = get(".labplot");
    let chosen, path;
    function reset() {
      chosen = [0, 4, 2, 1, 5];
      path = "chosen";
      all("input").forEach((a) => (a.value = a.defaultValue));
      update();
    }
    function update() {
      const vars = all("input").map((a) => {
        a.parentNode.querySelector("output").value = a.value;
        return +a.value;
      });
      if (root.dataset.model === "picking") {
        const routes = { chosen: walk(chosen), best: optimise(chosen) };
        const selected = routes[path];
        all("[data-pick]").forEach((b, i) =>
          b.setAttribute("aria-pressed", chosen.includes(i)),
        );
        all("[data-path]").forEach((b) => {
          b.setAttribute("aria-pressed", path === b.dataset.path);
          b.querySelector("span").textContent =
            routes[b.dataset.path].length.toFixed(1) + " m";
        });
        const curve = get(".route-ink");
        curve.setAttribute("d", "M" + selected.points.join(" L"));
        if (
          !matchMedia("(prefers-reduced-motion: reduce)").matches &&
          curve.animate &&
          selected.length > 0
        ) {
          const len = selected.length * 10;
          curve.animate(
            [
              { strokeDasharray: len, strokeDashoffset: len },
              { strokeDasharray: len, strokeDashoffset: 0 },
            ],
            { duration: 560, easing: "ease-out" },
          );
        }
        const names = (ids) => ids.map((i) => "ABCDEF"[i]).join(" → ");
        info.textContent = chosen.length
          ? names(selected.order) +
            "   ·   " +
            selected.length.toFixed(1) +
            " m"
          : l("Choose a stop", "Nuqtani tanlang");
        desc.textContent =
          l("Distance saved", "Tejalgan masofa") +
          " · " +
          (routes.chosen.length - routes.best.length).toFixed(1) +
          " m";
      } else if (root.dataset.model === "stock") {
        const { days, loss } = stock(...vars);
        const y = (q) => 231 - q * 1.5;
        plot.innerHTML =
          grid +
          [0, 40, 80, 120].map((v) => text(16, y(v) + 5, v)).join("") +
          line("M35 231H480") +
          line(
            "M" + days.map(({ qty }, i) => [45 + 33 * i, y(qty)]).join("L"),
            hot,
            3,
          ) +
          days
            .map(
              ({ qty, inbound }, i) =>
                dot(
                  45 + 33 * i,
                  y(qty),
                  inbound ? "white" : hot,
                  inbound ? 6 : 3,
                ) + text(45 + 33 * i, 255, i + 1),
            )
            .join("");
        info.textContent =
          l("Lost units", "Yetishmadi") +
          " · " +
          loss +
          "   /   " +
          l("Closing stock", "Yakuniy zaxira") +
          " · " +
          days.at(-1).qty;
        desc.textContent =
          l(
            "White dots show arrivals. Daily demand",
            "Oq nuqtalar yangi yuk kelgan kunlar. Kunlik talab",
          ) +
          " · " +
          days.map((d) => d.need).join(", ") +
          ". " +
          l("Closing stock", "Kun oxiridagi qoldiq") +
          " · " +
          days.map((d) => d.qty).join(", ") +
          ".";
      } else {
        const [p, shift] = vars,
          { eq, demand, supply, amount } = market(p, shift);
        const x = (q) => 40 + q * 3.35,
          y = (p) => 230 - p * 3.5;
        plot.innerHTML =
          grid +
          line("M40 20V230H480") +
          text(23, 25, "P") +
          text(479, 252, "Q") +
          line(`M40 ${y(p)}H480`, "#aaa79d") +
          line(
            `M${x(100 + shift)} 230L${x(Math.max(0, shift))} ${y(Math.min(50, (100 + shift) / 2))}`,
            hot,
            3,
          ) +
          line(`M${x(10)} 230L${x(60)} ${y(50)}`, "#fff", 3) +
          line("M105 25h24", hot, 3) +
          text(177, 30, l("Demand", "Talab")) +
          line("M271 25h24", "#fff", 3) +
          text(340, 30, l("Supply", "Taklif")) +
          dot(x(demand), y(p), hot, 6) +
          dot(x(supply), y(p), "white", 6) +
          dot(x(amount), y(eq), "#fff", 7) +
          dot(x(amount), y(eq), hot, 4) +
          text(18, y(p) + 5, p) +
          text(
            240,
            269,
            "P* = " + eq.toFixed(2) + "    Q* = " + amount.toFixed(2),
          );
        info.textContent =
          l("Demand", "Talab") +
          " " +
          demand +
          " / " +
          l("Supply", "Taklif") +
          " " +
          supply +
          " · " +
          (supply === demand
            ? l("Equilibrium", "Muvozanat")
            : (demand > supply
                ? l("Shortage", "Taqchillik")
                : l("Surplus", "Ortiqcha")) +
              " " +
              Math.abs(demand - supply));
        desc.textContent =
          l("Equilibrium", "Muvozanat") +
          " · P* = " +
          eq.toFixed(2) +
          " / Q* = " +
          amount.toFixed(2);
      }
    }
    all("input").forEach((b) => (b.oninput = update));
    all("[data-pick]").forEach(
      (b, i) =>
        (b.onclick = () => {
          chosen = chosen.includes(i)
            ? chosen.filter((v) => v !== i)
            : [...chosen, i];
          path = "chosen";
          update();
        }),
    );
    all("[data-path]").forEach(
      (b) =>
        (b.onclick = () => {
          path = b.dataset.path;
          update();
        }),
    );
    if (get("[data-clear]"))
      get("[data-clear]").onclick = () => {
        chosen = [];
        update();
      };
    get("[data-reset]").onclick = reset;
    reset();
  }
})();
