// Pure functions shared by the laboratory and the Node tests.
(function (scope) {
  const dock = [47, 240];
  const stops = [
    [47, 64],
    [129, 172],
    [211, 92],
    [293, 190],
    [375, 130],
    [457, 69],
  ];
  function walk(order) {
    let points = [dock],
      length = 0;
    function go(next) {
      const [x, y] = points.at(-1);
      length += Math.abs(next[0] - x) + Math.abs(next[1] - y);
      points.push(next);
    }
    for (const id of [...order, -1]) {
      const [x, y] = points.at(-1),
        [u, v] = id === -1 ? dock : stops[id];
      if (u !== x) {
        const aisle = y - 24 + v - 24 <= 240 - y + 240 - v ? 24 : 240;
        go([x, aisle]);
        go([u, aisle]);
      }
      go([u, v]);
    }
    return { points, length: length / 10, order };
  }
  function optimise(ids) {
    let best = walk(ids);
    function search(left, chosen) {
      if (!left.length) {
        const path = walk(chosen);
        if (path.length < best.length) best = path;
        return;
      }
      left.forEach((id) =>
        search(
          left.filter((v) => v !== id),
          [...chosen, id],
        ),
      );
    }
    search(ids, []);
    return best;
  }
  function stock(delay, limit, lot) {
    let due = -1,
      qty = 40,
      loss = 0;
    const days = [8, 11, 7, 12, 8, 14, 10, 6, 15, 11, 8, 10, 13, 9].map(
      (need, day) => {
        const inbound = due === day ? lot : 0;
        if (inbound) {
          qty += lot;
          due = -1;
        }
        loss += Math.max(0, need - qty);
        qty = Math.max(0, qty - need);
        if (due === -1 && qty <= limit) due = day + delay;
        return { qty, need, inbound };
      },
    );
    return { days, loss };
  }
  function market(price, shift) {
    const eq = (90 + shift) / 3;
    return {
      eq,
      amount: 10 + eq,
      demand: 100 + shift - 2 * price,
      supply: 10 + price,
    };
  }
  const limits = [
    [20, 200, 10, 100],
    [1, 14, 1, 5],
    [0, 500, 25, 150],
  ];
  function bounded(raw, [min, max, step, initial]) {
    if (
      raw == null ||
      String(raw).trim() === "" ||
      !Number.isFinite(Number(raw))
    )
      return initial;
    return Math.max(
      min,
      Math.min(max, min + Math.round((Number(raw) - min) / step) * step),
    );
  }
  function reorder(...args) {
    const [d, L, ss] = limits.map((lim, i) => bounded(args[i], lim));
    return { d, L, ss, lead: d * L, rop: d * L + ss };
  }
  // The pattern repeats every six months. All observations are synthetic.
  const noise = [-5, 7, -3, 4, 1, -6];
  const demand = Array.from(
    { length: 18 },
    (_, i) => 80 + 3 * i + noise[i % 6],
  );
  function forecast(series = demand, window = 3, split = 12) {
    const k = bounded(window, [2, 6, 1, 3]);
    const rows = series.map((actual, i) => {
      const history = series.slice(Math.max(0, i - k), i);
      const naive = series[i - 1] ?? null;
      const average =
        history.length === k && history.every(Number.isFinite)
          ? history.reduce((a, b) => a + b, 0) / k
          : null;
      return {
        month: i + 1,
        actual,
        naive,
        average,
        evaluate: i >= split && [actual, naive, average].every(Number.isFinite),
      };
    });
    const test = rows.filter((r) => r.evaluate);
    const mae = (key) =>
      test.length
        ? test.reduce((s, r) => s + Math.abs(r[key] - r.actual), 0) /
          test.length
        : null;
    return {
      rows,
      window: k,
      n: test.length,
      naive: mae("naive"),
      average: mae("average"),
    };
  }
  // Undirected teaching graph. Each edge has separate distance (km) and time (min).
  const roads = [
    ["A", "B", 2, 7],
    ["B", "C", 3, 5],
    ["A", "C", 8, 8],
    ["B", "D", 5, 6],
    ["C", "D", 4, 9],
    ["D", "E", 2, 4],
    ["C", "E", 10, 9],
    ["E", "F", 3, 4],
  ];
  function shortest(start, end, blocked = "", metric = "km", edges = roads) {
    const weight = metric === "km" ? 2 : 3,
      open = new Set(edges.flatMap((a) => a.slice(0, 2)));
    if (!open.has(start) || !open.has(end)) return null;
    const dist = new Map([[start, 0]]),
      prev = new Map();
    while (open.size) {
      const v = [...open]
        .filter((x) => dist.has(x))
        .sort((a, b) => dist.get(a) - dist.get(b))[0];
      if (!v) return null;
      open.delete(v);
      if (v === end) break;
      for (const edge of edges) {
        const [a, b] = edge,
          u = a === v ? b : b === v ? a : null;
        if (!open.has(u) || blocked === a + b || blocked === b + a) continue;
        const cost = dist.get(v) + edge[weight];
        if (cost < (dist.get(u) ?? Infinity)) {
          dist.set(u, cost);
          prev.set(u, [v, edge]);
        }
      }
    }
    const path = [end];
    let km = 0,
      min = 0;
    while (path[0] !== start) {
      const [v, edge] = prev.get(path[0]);
      path.unshift(v);
      km += edge[2];
      min += edge[3];
    }
    return { path, km, min };
  }
  scope.atlasModels = {
    walk,
    optimise,
    stock,
    market,
    limits,
    bounded,
    reorder,
    demand,
    forecast,
    roads,
    shortest,
  };
})(globalThis);
