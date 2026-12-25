import { test } from "node:test";
import assert from "node:assert/strict";
import { commonPrefix, proxySize, fold, matches, mmss, playerView, previousUid, rewriteImage, storiesFrom, tonight, type Story, type TodoItem } from "../src/stories-model.ts";

const story = (n: number, title: string): Story => ({ id: `library://track/${n}`, n, title });

test("fold drops case and diacritics, đ becomes d", () => {
  assert.equal(fold("Snežana i sedam patuljaka"), "snezana i sedam patuljaka");
  assert.equal(fold("Đavolja varoš, Čarobni Božić!"), "davolja varos carobni bozic");
});

test("search matches word starts without accents, or the story's number", () => {
  const s = story(2, "Snežana i sedam patuljaka");
  assert.ok(matches(s, "snez"));
  assert.ok(matches(s, "sed snež"));
  assert.ok(matches(s, "2"));
  assert.ok(matches(s, ""));
  assert.ok(!matches(s, "zana"));
  assert.ok(!matches(s, "3"));
  assert.ok(matches(story(12, "101 dalmatinac"), "101"));
});

test("the common 'X - ' prefix comes off titles, only when all have it", () => {
  assert.equal(commonPrefix(["Bedtime Stories - Aladin", "Bedtime Stories - Pinokio"]), "Bedtime Stories - ");
  assert.equal(commonPrefix(["Bedtime Stories - Aladin", "Pinokio"]), "");
  const list = storiesFrom(
    [
      { title: "Bedtime Stories - Aladin", media_content_id: "library://track/1", thumbnail: "http://192.168.1.10:8095/imageproxy/a?size=0" },
      { title: "Bedtime Stories - Pinokio", media_content_id: "library://track/2" },
    ],
    { image_rewrite: { "http://192.168.1.10:8095": "https://music.example/" } },
  );
  assert.deepEqual(list.map((s) => [s.n, s.title]), [[1, "Aladin"], [2, "Pinokio"]]);
  assert.equal(list[0].image, "https://music.example/imageproxy/a?size=0");
  assert.equal(list[1].image, undefined);
});

test("a configured cover beats the artwork of the album, others keep theirs", () => {
  const album = "http://192.168.1.10:8095/imageproxy/album?size=0";
  const list = storiesFrom(
    [1, 2, 3].map((n) => ({ title: `Story ${n}`, media_content_id: `library://track/${n}`, thumbnail: album })),
    {
      covers: { "library://track/1": "http://192.168.1.10:8095/imageproxy/one?size=0", "library://track/3": "" },
      image_rewrite: { "http://192.168.1.10:8095": "https://music.example" },
    },
  );
  assert.deepEqual(list.map((s) => s.image), [
    "https://music.example/imageproxy/one?size=0",
    "https://music.example/imageproxy/album?size=0",
    "https://music.example/imageproxy/album?size=0",
  ]);
});

test("image addresses are rewritten and resized", () => {
  assert.equal(rewriteImage("http://h:1/imageproxy/x?size=0", { "http://h:1": "https://m" }, 256), "https://m/imageproxy/x?size=256");
  assert.equal(rewriteImage("http://h:1/imageproxy/x?size=0", {}, 96), "http://h:1/imageproxy/x?size=160");
  assert.equal(rewriteImage("http://h:1/imageproxy/x?size=0", {}, 300), "http://h:1/imageproxy/x?size=512");
  assert.equal(rewriteImage("http://h:1/imageproxy/x?size=0", {}, 4000), "http://h:1/imageproxy/x?size=0");
  assert.equal(rewriteImage("https://other/x.jpg", { "http://h:1": "https://m" }, 256), "https://other/x.jpg");
});

test("tonight keeps list order and skips done or unknown items", () => {
  const by = new Map([story(1, "A"), story(2, "B")].map((s) => [s.id, s]));
  const items: TodoItem[] = [
    { uid: "u2", summary: "B", description: "library://track/2", status: "needs_action" },
    { uid: "x", summary: "typed by hand", status: "needs_action" },
    { uid: "u1", summary: "A", description: "library://track/1", status: "needs_action" },
    { uid: "d", summary: "A", description: "library://track/1", status: "completed" },
  ];
  assert.deepEqual(tonight(items, by).map((t) => t.item.uid), ["u2", "u1"]);
});

test("previous uid for a move", () => {
  const order = ["a", "b", "c", "d"];
  assert.equal(previousUid(order, "c", 0), undefined);
  assert.equal(previousUid(order, "a", 2), "c");
  assert.equal(previousUid(order, "d", 1), "a");
  assert.equal(previousUid(order, "b", 99), "d");
});

test("player view: a story from the album, its live position", () => {
  const by = new Map([[story(3, "Kralj lavova").id, story(3, "Kralj lavova")]]);
  const t = "2026-12-20T20:00:00.000Z";
  const s = (state: string, attrs: Record<string, unknown>) => ({ entity_id: "media_player.kids_room", state, attributes: attrs, last_changed: t, last_updated: t });
  const v = playerView(s("playing", { media_content_id: "library://track/3", media_position: 100, media_position_updated_at: t, media_duration: 545, volume_level: 0.2 }), by, Date.parse(t) + 30_000);
  assert.equal(v.active, true);
  assert.equal(v.story?.title, "Kralj lavova");
  assert.equal(Math.round(v.position!), 130);
  const paused = playerView(s("paused", { media_content_id: "library://track/3", media_position: 100, media_position_updated_at: t }), by, Date.parse(t) + 30_000);
  assert.equal(paused.playing, false);
  assert.equal(paused.position, 100);
  assert.equal(playerView(s("playing", { media_content_id: "library://track/999" }), by).active, false);
  assert.equal(playerView(s("idle", { media_content_id: "library://track/3" }), by).active, false);
});

test("mm:ss", () => {
  assert.equal(mmss(545), "9:05");
  assert.equal(mmss(-3), "0:00");
});

test("proxy sizes round up to what Music Assistant serves", () => {
  assert.equal(proxySize(80), 80);
  assert.equal(proxySize(81), 160);
  assert.equal(proxySize(2000), 0);
});
