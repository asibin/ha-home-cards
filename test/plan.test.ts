import assert from "node:assert/strict";
import { test } from "node:test";
import { bbox, boundaries, classColor, classify, floorBox, isCompact, labelPoint, planWatched, treads, type PlanConfig } from "../src/plan.ts";

test("classify: comfort band is neutral, three classes each side", () => {
  assert.equal(classify(22, "temperature"), 0);
  assert.equal(classify(20, "temperature"), 0);
  assert.equal(classify(24, "temperature"), 0);
  assert.equal(classify(24.1, "temperature"), 1);
  assert.equal(classify(25.5, "temperature"), 1);
  assert.equal(classify(25.6, "temperature"), 2);
  assert.equal(classify(29, "temperature"), 3);
  assert.equal(classify(40, "temperature"), 3);
  assert.equal(classify(19.9, "temperature"), -1);
  assert.equal(classify(10, "temperature"), -3);
  assert.equal(classify(33, "humidity"), -2);
  assert.equal(classify(20, "humidity"), -3);
  assert.equal(classify(62, "humidity"), 1);
});

test("classColor: warm arm is hot or dry, cool arm is cold or humid", () => {
  assert.equal(classColor(0, "temperature"), "var(--plan-mid)");
  assert.equal(classColor(2, "temperature"), "var(--plan-warm-2)");
  assert.equal(classColor(-1, "temperature"), "var(--plan-cool-1)");
  assert.equal(classColor(-3, "humidity"), "var(--plan-warm-3)");
  assert.equal(classColor(1, "humidity"), "var(--plan-cool-1)");
});

test("boundaries step out from the comfort band", () => {
  assert.deepEqual(boundaries("temperature"), [17, 18.5, 20, 24, 25.5, 27]);
  assert.deepEqual(boundaries("humidity"), [30, 35, 40, 60, 65, 70]);
});

test("geometry: bbox, label point, compact rooms, floor box", () => {
  const l: [number, number][] = [[0, 0], [400, 0], [400, 300], [0, 300]];
  assert.deepEqual(bbox(l), { x: 0, y: 0, w: 400, h: 300 });
  assert.deepEqual(labelPoint({ area: "a", points: l }), [200, 150]);
  assert.deepEqual(labelPoint({ area: "a", points: l, label: [10, 20] }), [10, 20]);
  assert.equal(isCompact({ area: "a", points: l }), false);
  assert.equal(isCompact({ area: "a", points: [[0, 0], [90, 0], [90, 200], [0, 200]] }), true);
  assert.equal(isCompact({ area: "a", points: [[0, 0], [330, 0], [330, 100], [0, 100]] }), true);
  assert.equal(isCompact({ area: "a", points: [[0, 0], [330, 0], [330, 130], [0, 130]] }), false);
  const f = { rooms: [{ area: "a", points: l }], openings: [{ entity: "x", line: [-20, 50, -20, 100] as [number, number, number, number] }] };
  assert.deepEqual(floorBox(f, 10), { x: -30, y: -10, w: 440, h: 320 });
});

test("treads run across the shorter side", () => {
  assert.equal(treads([0, 0, 100, 280]).length, 9);
  assert.deepEqual(treads([0, 0, 100, 60], 50), [[50, 0, 50, 60]]);
});

test("planWatched lists sensors, lights, AC and openings of rooms on the plan", () => {
  const plan: PlanConfig = { floors: [{ rooms: [{ area: "a", points: [] }], openings: [{ entity: "binary_sensor.w", line: [0, 0, 1, 1] }] }] };
  const rooms = [
    { area: "a", temperature: "sensor.t", lights: ["light.a"], climate: ["climate.a"] },
    { area: "b", temperature: "sensor.b" },
  ];
  assert.deepEqual(planWatched(plan, rooms), ["binary_sensor.w", "sensor.t", "light.a", "climate.a"]);
  assert.deepEqual(planWatched(undefined, rooms), []);
});
