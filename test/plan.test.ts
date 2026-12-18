import assert from "node:assert/strict";
import { test } from "node:test";
import { area, bbox, boundaries, classColor, classify, doorGap, doorPaths, floorBox, isCompact, labelPoint, planWatched, treads, walkLine, walkPoints, windowRect, type PlanConfig } from "../src/plan.ts";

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
  const f = { rooms: [{ area: "a", points: l }], windows: [{ entity: "x", line: [-20, 50, -20, 100] as [number, number, number, number] }] };
  assert.deepEqual(floorBox(f, 10), { x: -30, y: -10, w: 440, h: 320 });
  // With an outline the walls are inside it, so only half a wall of margin.
  assert.deepEqual(floorBox({ ...f, outline: [[-30, -30], [430, -30], [430, 330], [-30, 330]] }, 10), { x: -35, y: -35, w: 470, h: 370 });
  assert.equal(area(l), 120000);
});

test("stairs: treads cross the direction of travel, walking line runs bottom to top", () => {
  assert.equal(treads({ rect: [0, 0, 100, 280] }, 28).length, 9);
  assert.deepEqual(treads({ rect: [0, 0, 100, 60], up: "e" }, 50), [[50, 0, 50, 60]]);
  assert.deepEqual(walkLine({ rect: [0, 0, 100, 200] }), [50, 0, 50, 200]);
  assert.deepEqual(walkLine({ rect: [0, 0, 100, 200], up: "n" }), [50, 200, 50, 0]);
  assert.deepEqual(walkPoints({ rect: [0, 0, 100, 200] }), [[50, 0], [50, 200]]);
  const turn = { rect: [0, 0, 100, 100] as [number, number, number, number], winders: { pivot: [0, 100] as [number, number], to: [[0, 0], [100, 0]] as [number, number][] }, walk: [[0, 50], [60, 50], [60, 100]] as [number, number][] };
  assert.deepEqual(treads(turn), [[0, 100, 0, 0], [0, 100, 100, 0]]);
  assert.deepEqual(walkPoints(turn), turn.walk);
});

test("doors: wall cut away from the swing, quarter arc from open to closed", () => {
  // Hinge on the inside face of a top wall, leaf swings down into the room.
  const d = { hinge: [0, 0] as [number, number], open: [0, 80] as [number, number], closed: [80, 0] as [number, number], wall: 30 };
  assert.deepEqual(doorGap(d, 20), [[0, 0], [80, 0], [80, -30], [0, -30]]);
  assert.deepEqual(doorPaths(d), { leaf: "M0,0L0,80", arc: "M0,80A80,80 0 0 0 80,0" });
  // Mirror image sweeps the other way.
  assert.equal(doorPaths({ hinge: [80, 0], open: [80, 80], closed: [0, 0] }).arc, "M80,80A80,80 0 0 1 0,0");
});

test("windows span the wall thickness", () => {
  assert.deepEqual(windowRect({ line: [10, 0, 10, 100] }, 30), [[-5, 0], [-5, 100], [25, 100], [25, 0]]);
});

test("planWatched lists sensors, lights, AC and openings of rooms on the plan", () => {
  const plan: PlanConfig = {
    floors: [{ rooms: [{ area: "a", points: [] }], windows: [{ entity: "binary_sensor.w", line: [0, 0, 1, 1] }, { line: [0, 0, 1, 1] }], doors: [{ hinge: [0, 0], open: [0, 1], closed: [1, 0], entity: "binary_sensor.d" }] }],
  };
  const rooms = [
    { area: "a", temperature: "sensor.t", lights: ["light.a"], climate: ["climate.a"] },
    { area: "b", temperature: "sensor.b" },
  ];
  assert.deepEqual(planWatched(plan, rooms), ["binary_sensor.d", "binary_sensor.w", "sensor.t", "light.a", "climate.a"]);
  assert.deepEqual(planWatched(undefined, rooms), []);
});

test("planWatched follows a room that borrows another area's sensor", () => {
  const plan: PlanConfig = { floors: [{ rooms: [{ area: "dining", climate: "b", points: [] }] }] };
  const rooms = [{ area: "dining", lights: ["light.d"] }, { area: "b", temperature: "sensor.b" }];
  assert.deepEqual(planWatched(plan, rooms), ["light.d", "sensor.b"]);
});
