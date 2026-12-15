import assert from "node:assert/strict";
import "../assets/models.js";
const { reorder, forecast, shortest, demand } = globalThis.atlasModels;
for (const [args, value] of [
  [[], 650],
  [[20, 1, 0], 20],
  [[200, 14, 500], 3300],
  [[100, 5, 0], 500],
  [[-1, 0, -1], 20],
  [[500, 99, 505], 3300],
  [["", "invalid", null], 650],
]) {
  const { lead, ss, rop } = reorder(...args);
  assert.equal(rop, value);
  assert.equal(lead + ss, rop);
}
assert.equal(reorder(96, 4.9, 146).rop, 650);
let f = forecast([10, 12, 14, 16], 2, 1);
assert.deepEqual(
  f.rows.map((r) => r.naive),
  [null, 10, 12, 14],
);
assert.deepEqual(
  f.rows.map((r) => r.average),
  [null, null, 11, 13],
);
assert.deepEqual([f.naive, f.average, f.n], [2, 3, 2]);
assert.equal(forecast([10, 12], 6, 0).average, null);
for (let k = 2; k <= 6; k++) {
  let base = forecast(demand, k);
  assert.equal(base.n, 6);
  for (let i = 12; i < 18; i++) {
    const changed = forecast(
      demand.map((d, j) => (j < i ? d : 10000)),
      k,
    );
    for (let key of ["average", "naive"])
      assert.equal(changed.rows[i][key], base.rows[i][key]);
  }
}
const g = [
  ["A", "B", 2, 7],
  ["B", "C", 3, 5],
  ["A", "C", 8, 8],
];
assert.equal(shortest("A", "C", "", "km", g).km, 5);
assert.equal(shortest("A", "C", "BC", "km", g).km, 8);
assert.equal(shortest("A", "C", "", "min").min, 8);
assert.equal(shortest("A", "F", "EF"), null);
assert.equal(shortest("A", "A").km, 0);
console.log(
  "Reorder point, chronological forecast and shortest-path fixtures passed.",
);
