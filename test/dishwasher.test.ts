import { test } from "node:test";
import assert from "node:assert/strict";
import { clock, dishwasherView, entityIds, programLabel, programs, secondsToMidnight, shortDuration } from "../src/dishwasher-model.ts";

const ids = entityIds({});
const T = "2026-12-19T20:00:00.000Z";
const st = (state: string, at = T) => ({ entity_id: "", state, attributes: {}, last_changed: at, last_updated: at });
const base = (over: Record<string, string> = {}) => {
  const s: Record<string, ReturnType<typeof st>> = {
    [ids.operation]: st("ready"),
    [ids.door]: st("closed"),
    [ids.remote_start]: st("on"),
    [ids.connectivity]: st("on"),
    [ids.salt]: st("off"),
    [ids.rinse_aid]: st("off"),
  };
  for (const [k, v] of Object.entries(over)) s[(ids as any)[k] ?? k] = st(v);
  return s;
};
const now = new Date("2026-12-19T21:00:00.000Z");

test("entity ids come from the prefix, overrides win", () => {
  const e = entityIds({ prefix: "bosch", entities: { stop: "button.bosch_stop_program" } });
  assert.equal(e.door, "sensor.bosch_door");
  assert.equal(e.stop, "button.bosch_stop_program");
});

test("programme labels from Home Connect keys", () => {
  assert.deepEqual(programLabel("dishcare_dishwasher_program_kurz_60"), { name: "Short", detail: "60°" });
  assert.deepEqual(programLabel("dishcare_dishwasher_program_intensiv_70"), { name: "Intensive", detail: "70°" });
  assert.deepEqual(programLabel("dishcare_dishwasher_program_auto_2"), { name: "Auto", detail: undefined });
  assert.deepEqual(programLabel("dishcare_dishwasher_program_machine_care"), { name: "Machine care", detail: undefined });
  const p = programs({ programs: ["dishcare_dishwasher_program_quick_45", { program: "x_program_eco_50", name: "Daily" }] });
  assert.deepEqual(p, [
    { program: "dishcare_dishwasher_program_quick_45", name: "Quick", detail: "45°" },
    { program: "x_program_eco_50", name: "Daily", detail: "50°" },
  ]);
  assert.equal(programs({}, ["a_program_glas_40"])[0].name, "Glass");
});

test("ready with the door shut can start; open door or Remote Start off say why", () => {
  assert.deepEqual([dishwasherView(base(), ids, now).phase, dishwasherView(base(), ids, now).blocked], ["idle", undefined]);
  const open = dishwasherView(base({ door: "open" }), ids, now);
  assert.equal(open.startable, true);
  assert.equal(open.blocked, "Close the door to start");
  assert.equal(dishwasherView(base({ remote_start: "off" }), ids, now).blocked, "Turn on Remote Start on the dishwasher");
});

test("offline when the operation state is unavailable or the connection is down", () => {
  assert.equal(dishwasherView(base({ operation: "unavailable" }), ids, now).phase, "offline");
  assert.equal(dishwasherView(base({ connectivity: "off" }), ids, now).phase, "offline");
  assert.equal(dishwasherView({}, ids, now).phase, "offline");
});

test("running: progress and end time", () => {
  const v = dishwasherView(base({ operation: "run", progress: "62", finish: "2026-12-19T22:05:00+00:00", active: "dishcare_dishwasher_program_kurz_60" }), ids, now);
  assert.equal(v.phase, "running");
  assert.equal(v.frac, 0.62);
  assert.equal(v.endsAt?.toISOString(), "2026-12-19T22:05:00.000Z");
  assert.equal(v.activeProgram, "dishcare_dishwasher_program_kurz_60");
  assert.equal(v.startable, false);
});

test("scheduled: start time from the delay option, ring fills towards it", () => {
  const s = base({ operation: "delayedstart" });
  s[ids.start_in] = st(String(4 * 3600), T); // set at 20:00 for 00:00
  const v = dishwasherView(s, ids, now);
  assert.equal(v.phase, "scheduled");
  assert.equal(v.startAt?.toISOString(), "2026-12-20T00:00:00.000Z");
  assert.equal(v.frac, 0.25);
});

test("finished and warnings", () => {
  const v = dishwasherView(base({ operation: "finished", salt: "present", rinse_aid: "confirmed" }), ids, now);
  assert.equal(v.phase, "finished");
  assert.equal(v.startable, true);
  assert.deepEqual(v.warnings, ["Salt nearly empty", "Rinse aid nearly empty"]);
});

test("time helpers", () => {
  assert.equal(secondsToMidnight(new Date(2026, 11, 19, 21, 45, 30)), 2 * 3600 + 14 * 60 + 30);
  assert.equal(shortDuration(65 * 60_000), "1 h 05");
  assert.equal(shortDuration(45 * 60_000), "45 min");
  assert.equal(clock((2 * 60 + 13.5) * 60_000), "2:14");
});
