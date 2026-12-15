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
  scope.atlasModels = { walk, optimise, stock, market };
})(globalThis);
