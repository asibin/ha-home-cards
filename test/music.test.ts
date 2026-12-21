import { test } from "node:test";
import assert from "node:assert/strict";
import { addCalls, blockers, canJoin, current, floorRooms, mediaType, onlyHereCalls, playCalls, removeCalls, roomsLabel, sessions, togglePick, type Session, type Speaker } from "../src/music-model.ts";
import type { HassEntity } from "../src/ha.ts";

const sp = (entity: string, floor: string, links?: string[], wholeFloor = true): Speaker => ({ entity, name: entity.split(".")[1], floor, links, wholeFloor });
const bath = sp("media_player.bath", "top", ["sonos", "airplay"]);
const bed = sp("media_player.bed", "top", ["sonos"]);
const kids = sp("media_player.kids", "top", ["sonos"], false);
const guest = sp("media_player.guest", "top", ["sonos", "airplay"]);
const kitchen = sp("media_player.kitchen", "bottom", ["sonos", "airplay"]);
const living = sp("media_player.living", "bottom", ["airplay"]);
const office = sp("media_player.office", "bottom", ["airplay"]);
const any = sp("media_player.any", "bottom");
const all = [bath, bed, kids, guest, kitchen, living, office];

const st = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({ entity_id, state, attributes, last_changed: "", last_updated: "" });

test("sessions: a group shows once under its leader, playing first", () => {
  const g = ["media_player.bath", "media_player.bed"];
  const states = {
    "media_player.bath": st("media_player.bath", "playing", { group_members: g, media_title: "First song" }),
    "media_player.bed": st("media_player.bed", "playing", { group_members: g }),
    "media_player.kids": st("media_player.kids", "paused", { group_members: [] }),
    "media_player.living": st("media_player.living", "idle", { group_members: [] }),
  };
  const s = sessions(states, ["media_player.kids", "media_player.living", "media_player.bed", "media_player.bath"]);
  assert.deepEqual(
    s.map((x) => [x.leader, x.members, x.state]),
    [
      ["media_player.bath", g, "playing"],
      ["media_player.kids", ["media_player.kids"], "paused"],
      ["media_player.living", ["media_player.living"], "idle"],
    ],
  );
  assert.equal(s[0].title, "First song");
});

test("current: the focused session while it plays, else the first that plays", () => {
  const a: Session = { leader: "a", members: ["a", "b"], state: "playing" };
  const k: Session = { leader: "k", members: ["k"], state: "paused" };
  const i: Session = { leader: "i", members: ["i"], state: "idle" };
  assert.equal(current([a, k, i])?.leader, "a");
  assert.equal(current([a, k, i], "k")?.leader, "k");
  assert.equal(current([a, k, i], "b")?.leader, "a");
  assert.equal(current([a, k, i], "i")?.leader, "a");
  assert.equal(current([i]), undefined);
});

test("compatibility: one link shared by the whole group", () => {
  assert.ok(canJoin(living, [bath]));
  assert.ok(canJoin(bed, [bath]));
  assert.ok(!canJoin(living, [bath, bed]));
  assert.deepEqual(blockers(living, [bath, bed]), [bed]);
  assert.ok(canJoin(kitchen, [bath, bed]));
  assert.ok(!canJoin(bed, [office]));
  assert.ok(canJoin(any, [bath, bed]));
  assert.ok(canJoin(living, [any]));
});

test("add joins new rooms to the leader", () => {
  const s: Session = { leader: bath.entity, members: [bath.entity], state: "playing" };
  assert.deepEqual(addCalls(s, [bed.entity, bath.entity]), [
    { domain: "media_player", service: "join", target: { entity_id: bath.entity }, data: { group_members: [bed.entity] } },
  ]);
  assert.deepEqual(addCalls(s, [bath.entity]), []);
});

test("remove unjoins any room, the last one pauses", () => {
  const s: Session = { leader: bath.entity, members: [bath.entity, bed.entity], state: "playing" };
  assert.deepEqual(removeCalls(s, bath.entity), [{ domain: "media_player", service: "unjoin", target: { entity_id: bath.entity } }]);
  assert.deepEqual(removeCalls({ ...s, members: [bath.entity] }, bath.entity), [{ domain: "media_player", service: "media_pause", target: { entity_id: bath.entity } }]);
  assert.deepEqual(removeCalls(s, living.entity), []);
});

test("only here: the others leave, the queue moves to the room", () => {
  const s: Session = { leader: bath.entity, members: [bath.entity, bed.entity, guest.entity], state: "playing" };
  assert.deepEqual(onlyHereCalls(s, living.entity), [
    { domain: "media_player", service: "unjoin", target: { entity_id: [bed.entity, guest.entity] } },
    { domain: "music_assistant", service: "transfer_queue", target: { entity_id: living.entity }, data: { source_player: bath.entity, auto_play: true } },
  ]);
  assert.deepEqual(onlyHereCalls(s, bath.entity), [{ domain: "media_player", service: "unjoin", target: { entity_id: [bed.entity, guest.entity] } }]);
  assert.deepEqual(onlyHereCalls(s, bed.entity), [
    { domain: "media_player", service: "unjoin", target: { entity_id: [guest.entity] } },
    { domain: "music_assistant", service: "transfer_queue", target: { entity_id: bed.entity }, data: { source_player: bath.entity, auto_play: true } },
  ]);
  const paused: Session = { leader: bath.entity, members: [bath.entity], state: "paused" };
  assert.deepEqual(onlyHereCalls(paused, living.entity), [
    { domain: "music_assistant", service: "transfer_queue", target: { entity_id: living.entity }, data: { source_player: bath.entity, auto_play: false } },
  ]);
});

test("play groups the rooms under the first, shuffles, plays", () => {
  assert.deepEqual(playCalls([bath.entity, bed.entity], "library://playlist/1"), [
    { domain: "media_player", service: "join", target: { entity_id: bath.entity }, data: { group_members: [bed.entity] } },
    { domain: "media_player", service: "shuffle_set", target: { entity_id: bath.entity }, data: { shuffle: true } },
    { domain: "music_assistant", service: "play_media", target: { entity_id: bath.entity }, data: { media_id: "library://playlist/1", media_type: "playlist", enqueue: "replace" } },
  ]);
  assert.equal(playCalls([bath.entity, bed.entity], "x", false, [bed.entity]).length, 2);
  assert.deepEqual(playCalls([], "x"), []);
});

test("whole floor skips opted-out rooms and ones that can't join", () => {
  const top = [bath, bed, kids, guest];
  assert.deepEqual(floorRooms(top, [bath]).map((s) => s.entity), [bed.entity, guest.entity]);
  assert.deepEqual(floorRooms([kitchen, living, office], [bath, bed]).map((s) => s.entity), [kitchen.entity]);
  assert.deepEqual(floorRooms([kitchen, living, office], []).map((s) => s.entity), [kitchen.entity, living.entity, office.entity]);
});

test("picking rooms drops earlier picks the new one can't group with", () => {
  assert.deepEqual(togglePick([bath.entity], bed, all), [bath.entity, bed.entity]);
  assert.deepEqual(togglePick([bath.entity, bed.entity], living, all), [bath.entity, living.entity]);
  assert.deepEqual(togglePick([bath.entity, bed.entity], bed, all), [bath.entity]);
});

test("rooms label", () => {
  assert.equal(roomsLabel(["Bathroom", "Bedroom"]), "Bathroom + Bedroom");
  assert.equal(roomsLabel(["Bathroom", "Bedroom", "Kitchen"]), "Bathroom + 2 rooms");
});

test("stations play as radio, without shuffle", () => {
  assert.equal(mediaType("radiobrowser://radio/abc-1"), "radio");
  assert.equal(mediaType("library://playlist/3"), "playlist");
  assert.equal(mediaType("spotify://album/x"), "album");
  assert.equal(mediaType("weird"), "playlist");
  assert.deepEqual(playCalls(["media_player.bath"], "radiobrowser://radio/abc-1"), [
    { domain: "music_assistant", service: "play_media", target: { entity_id: "media_player.bath" }, data: { media_id: "radiobrowser://radio/abc-1", media_type: "radio", enqueue: "replace" } },
  ]);
});
