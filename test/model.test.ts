import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluateAlerts, firstAvailable, greeting, groupByFloor, normalizeRoom, roomLine, roomStatus, shortName, summarize, untilText, type States } from "../src/model.ts";

const st = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state, attributes, last_changed: "", last_updated: "" });
const states = (...xs: ReturnType<typeof st>[]): States => Object.fromEntries(xs.map((x) => [x.entity_id, x]));

test("firstAvailable skips offline and non-numeric sensors", () => {
  const s = states(st("sensor.a", "unavailable"), st("sensor.b", "abc"), st("sensor.c", "21.5"));
  assert.equal(firstAvailable(s, ["sensor.a", "sensor.b", "sensor.c"])?.entity_id, "sensor.c");
  assert.equal(firstAvailable(s, "sensor.a"), undefined);
  assert.equal(firstAvailable(s, undefined), undefined);
});

test("roomStatus counts lights, openings, media, climate and offline", () => {
  const s = states(
    st("light.a", "on"),
    st("light.b", "off"),
    st("binary_sensor.w", "on"),
    st("binary_sensor.d", "unavailable"),
    st("media_player.tv", "on"),
    st("media_player.sonos", "paused"),
    st("climate.ac", "cool"),
    st("sensor.t", "unavailable"),
    st("sensor.t2", "24.2"),
  );
  const r = roomStatus(s, {
    area: "x",
    temperature: ["sensor.t", "sensor.t2"],
    lights: ["light.a", "light.b", "light.missing"],
    openings: ["binary_sensor.w", "binary_sensor.d"],
    media: ["media_player.tv", "media_player.sonos"],
    climate: ["climate.ac"],
  });
  assert.equal(r.temperature, 24.2);
  assert.deepEqual(r.lights, ["light.a", "light.b"]);
  assert.deepEqual(r.lightsOn, ["light.a"]);
  assert.deepEqual(r.open, ["binary_sensor.w"]);
  assert.deepEqual(r.media, ["media_player.tv"]);
  assert.deepEqual(r.climate, ["climate.ac"]);
  assert.deepEqual(r.offline, ["binary_sensor.d", "sensor.t"]);
  assert.equal(roomLine(r, () => "Cooling to 24°"), "Cooling to 24° · 1 light on · 1 open · On");
});

test("roomLine says all lights on only for several lights", () => {
  const base = { lights: ["a", "b"], lightsOn: ["a", "b"], open: [], media: [], climate: [], offline: [] };
  assert.equal(roomLine(base), "All lights on");
  assert.equal(roomLine({ ...base, lights: ["a"], lightsOn: ["a"] }), "1 light on");
  assert.equal(roomLine({ ...base, lightsOn: [] }), "");
});

test("summarize dedupes lights shared by two rooms and spans temperatures", () => {
  const s = states(st("light.a", "on"), st("sensor.t1", "19.6"), st("sensor.t2", "28.9"));
  const sum = summarize(s, [
    { area: "a", lights: ["light.a"], temperature: "sensor.t1" },
    { area: "b", lights: ["light.a"], temperature: "sensor.t2" },
  ]);
  assert.equal(sum.lightsOnCount, 1);
  assert.equal(sum.tempMin, 19.6);
  assert.equal(sum.tempMax, 28.9);
});

test("alerts: leak, appliance progress, laundry flag, battery, offline, sorted by severity", () => {
  const now = new Date("2026-12-18T10:00:00Z");
  const s = states(
    st("binary_sensor.leak_bath", "on", { friendly_name: "Water Leakage Sensor Bathroom Moisture" }),
    st("binary_sensor.leak_sink", "off"),
    st("sensor.dw", "run", { friendly_name: "Dishwasher" }),
    st("sensor.dw_progress", "42"),
    st("sensor.dw_end", "2026-12-18T10:25:00Z"),
    st("input_boolean.laundry", "on"),
    st("sensor.remote_battery", "4", { device_class: "battery", friendly_name: "Hue Switch Battery" }),
    st("sensor.ok_battery", "90", { device_class: "battery" }),
    st("binary_sensor.clock_low", "on", { device_class: "battery", friendly_name: "Clock Low battery" }),
    st("binary_sensor.win", "unavailable", { friendly_name: "Door/Window Sensor - Dining Room" }),
  );
  const alerts = evaluateAlerts(
    s,
    [
      { type: "state", entity: "sensor.dw", state: ["run", "pause"], name: "Dishwasher", progress: "sensor.dw_progress", end: "sensor.dw_end" },
      { type: "state", entity: "input_boolean.laundry", name: "Laundry is done", severity: "warning" },
      { type: "battery", threshold: 10 },
      { type: "offline", entities: ["binary_sensor.win", "binary_sensor.leak_sink"] },
      { type: "any_on", entities: ["binary_sensor.leak_bath", "binary_sensor.leak_sink"], name: "Water leak" },
      { type: "state", entity: "sensor.dw", state: "finished", name: "never" },
    ],
    now,
  );
  assert.deepEqual(alerts.map((a) => a.title), ["Water leak", "Laundry is done", "2 low batteries", "Dishwasher", "1 sensor offline"]);
  assert.equal(alerts[0].message, "Bathroom");
  assert.equal(alerts[2].message, "Hue Switch 4%, Clock");
  assert.equal(alerts[3].progress, 42);
  assert.equal(alerts[3].endsAt?.toISOString(), "2026-12-18T10:25:00.000Z");
  assert.equal(alerts[4].message, "Dining Room");
});

test("alerts: past end time and remaining-minutes sensor", () => {
  const now = new Date("2026-12-18T10:00:00Z");
  const s = states(st("sensor.p", "running"), st("sensor.end", "2026-12-18T09:00:00Z"), st("sensor.min", "90"));
  const [a] = evaluateAlerts(s, [{ type: "state", entity: "sensor.p", state: "running", end: "sensor.end", remaining: "sensor.min" }], now);
  assert.equal(a.endsAt?.toISOString(), "2026-12-18T11:30:00.000Z");
});

test("shortName strips sensor type prefixes and suffixes", () => {
  assert.equal(shortName("Door/Window Sensor - Kid's Balcony Opening"), "Kid's Balcony");
  assert.equal(shortName("Door/Window Sensor Office Window Opening"), "Office Window");
  assert.equal(shortName("Water Leakage Sensor Shower"), "Shower");
  assert.equal(shortName("Living Room AC"), "Living Room AC");
});

test("greeting, untilText, groupByFloor", () => {
  assert.equal(greeting(new Date(2026, 0, 1, 8)), "Good morning");
  assert.equal(greeting(new Date(2026, 0, 1, 20)), "Good evening");
  const now = new Date(0);
  assert.equal(untilText(new Date(25 * 60_000), now), "25 min left");
  assert.equal(untilText(new Date(125 * 60_000), now), "2 h 5 min left");
  const g = groupByFloor([{ floor: "top" }, { floor: "bottom" }, {}, { floor: "top" }], ["bottom", "top"]);
  assert.deepEqual(g.map((x) => [x.floor, x.rooms.length]), [["bottom", 1], ["top", 2], ["", 1]]);
});

test("media items with a card count like plain media players", () => {
  const s = states(st("media_player.yasss", "playing"), st("media_player.tv", "on", { device_class: "tv" }));
  const room = { area: "office", media: [{ entity: "media_player.yasss", card: { type: "custom:button-card" } }, "media_player.tv"] };
  const n = normalizeRoom(room);
  assert.deepEqual(n.media, ["media_player.yasss", "media_player.tv"]);
  assert.deepEqual(Object.keys(n.media_cards!), ["media_player.yasss"]);
  const r = roomStatus(s, room);
  assert.deepEqual(r.media, ["media_player.yasss", "media_player.tv"]);
  assert.equal(r.mediaLabel, "Playing");
  assert.deepEqual(summarize(s, [room]).playing, ["media_player.yasss"]);
});
