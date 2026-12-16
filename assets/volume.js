(() => {
  const all = (s, root = document) => Array.from(root.querySelectorAll(s));
  const one = (s, root = document) => root.querySelector(s);
  const index = one("#contents"),
    zoom = one(".zoom");
  function openIndex() {
    if (!index.open) {
      opener =
        document.activeElement === document.body
          ? keyButton
          : document.activeElement;
      index.showModal();
    }
    one("input", index).focus();
  }
  const keyButton = one("[data-directory]");
  let opener;
  index.addEventListener("close", () => {
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  });
  index.addEventListener("cancel", () => {
    opener = opener || keyButton;
  });
  if (index.showModal) {
    one("[data-directory]").onclick = (e) => {
      if (!e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        openIndex();
      }
    };
    addEventListener("keydown", (e) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !zoom.open
      ) {
        e.preventDefault();
        openIndex();
      }
    });
  }
  all("dialog").forEach((d) => {
    d.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        d.close();
      }
    });
    one("[data-dismiss]", d).onclick = () => d.close();
    d.onclick = (e) => {
      if (e.target.closest("a")) d.close();
      if (e.target !== d) return;
      let box = d.getBoundingClientRect();
      if (
        e.clientX < box.left ||
        e.clientX > box.right ||
        e.clientY < box.top ||
        e.clientY > box.bottom
      )
        d.close();
    };
  });
  for (const b of all("[data-enlarge]")) {
    b.onclick = () => {
      const fig = one("figure", zoom),
        img = one("img", b).cloneNode();
      img.loading = "eager";
      fig.replaceChildren(
        img,
        one("figcaption", b.closest("figure")).cloneNode(true),
      );
      zoom.showModal();
    };
  }
  for (const btn of all("[data-enlarge]")) {
    if (!zoom.showModal)
      btn.onclick = () => location.assign(one("img", btn).src);
  }
  const rate = one("#rate");
  if (rate) {
    const plot = one(".base-plot"),
      fmt = new Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 2,
      });
    function redraw() {
      const v = +rate.value,
        peak = 100 + v,
        final = peak * (1 - v / 100);
      one("output", plot).value = v + "%";
      all(".mini-bars div", plot).forEach((b, i) => {
        const n = [100, peak, final][i];
        one("strong", b).textContent = fmt.format(n);
        one("i", b).style.width = n / 1.8 + "%";
      });
      one("p", plot).textContent =
        "100 × (1 + " + v + "%) × (1 − " + v + "%) = " + fmt.format(final);
    }
    rate.oninput = redraw;
    redraw();
  }
  function fallback(img) {
    if (img.closest(".sphere") || img.dataset.failed) return;
    img.dataset.failed = "true";
    img.hidden = true;
    const note = document.createElement("span");
    note.className = "omitted";
    note.textContent =
      img.alt ||
      (document.documentElement.lang === "en"
        ? "Image unavailable"
        : "Tasvir ochilmadi");
    img.after(note);
    const trigger = img.closest("[data-enlarge]");
    if (trigger) trigger.disabled = true;
  }
  all("img").forEach((img) => {
    img.addEventListener("error", () => fallback(img));
    if (img.complete && !img.naturalWidth) fallback(img);
  });
  const normal = (s) =>
    s
      .toLocaleLowerCase()
      .replace(/[‘’'ʻ`ʼ]/g, "")
      .trim();
  for (const frame of all("[data-filter]")) {
    const query = one("input[type=search]", frame),
      category = one("select", frame),
      count = one("[data-count]", frame);
    if (!query) continue;
    const rows = all("[data-record]", frame).map((el) => [
      el,
      normal(el.textContent),
    ]);
    const filter = () => {
      let n = 0;
      const terms = normal(query.value).split(/\s+/);
      for (const [row, label] of rows) {
        row.hidden = !!(
          (category?.value && row.dataset.record !== category.value) ||
          !terms.every((t) => label.includes(t))
        );
        if (!row.hidden) n++;
      }
      all("[data-group]", frame).forEach(
        (g) => (g.hidden = !one("[data-record]:not([hidden])", g)),
      );
      one("[data-none]", frame).hidden = n > 0;
      if (count) count.textContent = n;
      clear.hidden = !query.value && !category?.value;
    };
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "reset-query";
    clear.textContent =
      document.documentElement.lang === "en" ? "Clear" : "Tozalash";
    query.parentElement.append(clear);
    clear.onclick = () => {
      query.value = "";
      if (category) category.value = "";
      filter();
      query.focus();
    };
    query.oninput = filter;
    query.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !frame.closest("dialog")) {
        e.preventDefault();
        clear.click();
      }
    });
    if (category) category.onchange = filter;
    all("[data-mode]", frame).forEach(
      (btn) =>
        (btn.onclick = () => {
          frame.classList.toggle("tiles", btn.dataset.mode === "gallery");
          all("[data-mode]", frame).forEach((b) =>
            b.setAttribute("aria-pressed", b === btn),
          );
        }),
    );
    filter();
  }
  const fields = all("[data-field]"),
    lab = all("[data-experiment]");
  let paths = [];
  if (fields.length) {
    const point = (i) => [
      300 + 228 * Math.sin((i * 2 * Math.PI) / fields.length),
      300 - 228 * Math.cos((i * 2 * Math.PI) / fields.length),
    ];
    const edge = (i, j) => {
      let a = point(i),
        b = j < 0 ? [300, 300] : point(j);
      const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      path.setAttribute("d", "M" + a + " Q300 300 " + b);
      paths.push([path, i, j]);
      one(".ties").append(path);
    };
    fields.forEach((el, i) => {
      el.dataset.links
        .split(" ")
        .filter(Boolean)
        .forEach((id) => {
          let j = fields.findIndex((v) => v.dataset.field === id);
          if (j >= 0) edge(i, j);
        });
      edge(i, -1);
    });
  }
  function activate(hash) {
    function exclusive(buttons, selector) {
      const picked = buttons.findIndex((a) => a.hash === hash),
        index = Math.max(0, picked);
      buttons.forEach((b, i) => {
        if (i === index) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
      all(selector).forEach((s, i) => (s.hidden = index !== i));
      return index;
    }
    if (lab.length) exclusive(lab, ".experiment");
    if (fields.length) {
      const active = exclusive(fields, ".field-note");
      fields.forEach((b) => b.classList.remove("related"));
      paths.forEach(([p, i, j]) => {
        p.classList.toggle("focus", active === i || active === j);
        if (active === i || active === j)
          fields[active === i ? j : i]?.classList.add("related");
      });
    }
    const target = document.getElementById(hash.slice(1));
    if (target?.matches("details")) target.open = true;
  }
  activate(location.hash);
  addEventListener("hashchange", () => activate(location.hash));
  addEventListener("atlasroute", (e) => activate(e.detail));
  for (const a of all("[data-field],[data-neighbour],[data-experiment]")) {
    a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      activate(a.hash);
      if (window !== top) return;
      e.preventDefault();
      if (location.hash !== a.hash) history.pushState(null, "", a.hash);
      dispatchEvent(new Event("hashchange"));
      if (a.matches("[data-neighbour]"))
        one("[data-field][aria-current]").focus({ preventScroll: true });
      if (innerWidth <= 820 && fields.length)
        one(".field-note:not([hidden])").scrollIntoView({ block: "nearest" });
    });
  }
  all(".book,[data-station]").forEach((a) =>
    a.addEventListener("click", () => activate(a.hash)),
  );
  if (one("[data-print]")) one("[data-print]").onclick = () => window.print();
})();
