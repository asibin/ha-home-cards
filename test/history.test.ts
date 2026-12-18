import { test } from "node:test";
import assert from "node:assert/strict";
import { areaPath, buckets, extent, linePath, spans } from "../src/history.ts";

test("buckets average readings and carry the last value through quiet buckets", () => {
  const s = [
    { t: 0, s: "20" },
    { t: 5, s: "22" },
    { t: 25, s: "24" },
  ];
  assert.deepEqual(buckets(s, 0, 40, 4), [21, 22, 24, 24]);
});

test("buckets are null before the first reading and after the sensor goes offline", () => {
  const s = [
    { t: 15, s: "20" },
    { t: 25, s: "unavailable" },
  ];
  assert.deepEqual(buckets(s, 0, 40, 4), [null, 20, null, null]);
});

test("spans are clipped to the window and left open at the end", () => {
  const s = [
    { t: -10, s: "cool" },
    { t: 10, s: "off" },
    { t: 20, s: "cool" },
  ];
  assert.deepEqual(spans(s, 0, 30, (x) => x === "cool"), [
    [0, 10],
    [20, 30],
  ]);
});

test("extent pads and widens flat series", () => {
  assert.deepEqual(extent([[21, 21.5], [null]], 0), [20.25, 22.25]);
  assert.deepEqual(extent([[18, 26]], 0.5), [17.5, 26.5]);
  assert.equal(extent([[null]]), undefined);
});

test("paths break at gaps", () => {
  const d = linePath([0, null, 1, 1], [0, 1], 10);
  assert.equal(d, "M0.00,10.00M66.67,0.00L100.00,0.00");
  assert.equal(areaPath([0, null, 1, 1], [0, 1], 10), "M66.67,10L66.67,0.00L100.00,0.00L100.00,10Z");
});
