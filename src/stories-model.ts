// Pure logic for home-stories (bedtime stories from one Music Assistant album), kept apart from Lit for tests.

import type { HassEntity } from "./ha.ts";

export interface StoriesConfig {
  /** The Music Assistant player the stories play on. */
  entity: string;
  /** The to-do list that holds tonight's stories, in order (local_todo). */
  todo: string;
  /** Music Assistant album to pick from, e.g. library://album/123. */
  album: string;
  /** Bedtime volume, 0..1. Default 0.2. */
  volume?: number;
  /** Script that plays the list; it gets `volume`. Default script.story_time_play. */
  play_script?: string;
  /** Script that turns the rest of the queue into the list during playback. Default script.story_time_sync. */
  sync_script?: string;
  /** Rewrites the start of artwork addresses, e.g. {"http://192.168.1.10:8095": "https://music.example"}. */
  image_rewrite?: Record<string, string>;
  /**
   * Covers by track URI, used instead of the artwork Home Assistant returns. Music Assistant prefers the album's
   * artwork to a track's own, so once the album has any, every story shows the same picture.
   */
  covers?: Record<string, string>;
  title?: string;
  /** Text before each track title to drop, e.g. "Bedtime Stories - ". Default: "<album artist> - " when every title has it. */
  strip_prefix?: string;
  /** Starting view: list or tiles. The last one used on a device wins. */
  view?: "list" | "tiles";
  /** The card is a page of its own: the tray's background reaches the bottom of the screen. */
  full_page?: boolean;
}

export interface Story {
  /** Music Assistant URI, e.g. library://track/456. */
  id: string;
  /** 1-based position on the album. */
  n: number;
  title: string;
  image?: string;
}

export interface TodoItem {
  uid: string;
  summary: string;
  description?: string | null;
  status: "needs_action" | "completed";
}

/** A browse_media child, as Home Assistant returns it. */
export interface BrowseChild {
  title: string;
  media_content_id: string;
  thumbnail?: string | null;
  can_play?: boolean;
}

/** Lower case, no diacritics, đ as d: "Snežana" and "snez" meet. */
export function fold(s: string): string {
  return s
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Every word of the query starts a word of the title, or the query is the story's number. */
export function matches(story: Story, query: string): boolean {
  const q = fold(query);
  if (!q) return true;
  if (/^\d+$/.test(q)) return String(story.n) === q || fold(story.title).includes(q);
  const words = fold(story.title).split(" ");
  return q.split(" ").every((part) => words.some((w) => w.startsWith(part)));
}

/** The common "<something> - " every title starts with, if there is one. */
export function commonPrefix(titles: string[]): string {
  if (titles.length < 2) return "";
  const first = titles[0].indexOf(" - ");
  if (first < 0) return "";
  const prefix = titles[0].slice(0, first + 3);
  return titles.every((t) => t.startsWith(prefix)) ? prefix : "";
}

/** Music Assistant's image proxy serves only these widths (0 is the original). */
const PROXY_SIZES = [80, 160, 256, 512, 1024];

/** The smallest size the proxy serves that is at least `px` wide. */
export function proxySize(px: number): number {
  return PROXY_SIZES.find((s) => s >= px) ?? 0;
}

export function rewriteImage(url: string | null | undefined, rewrite: Record<string, string> = {}, size?: number): string | undefined {
  if (!url) return undefined;
  let out = url;
  for (const [from, to] of Object.entries(rewrite)) {
    if (out.startsWith(from)) {
      out = to.replace(/\/$/, "") + out.slice(from.replace(/\/$/, "").length);
      break;
    }
  }
  if (size && /[?&]size=\d+/.test(out)) out = out.replace(/([?&]size=)\d+/, `$1${proxySize(size)}`);
  return out;
}

export function storiesFrom(children: BrowseChild[], cfg: Pick<StoriesConfig, "strip_prefix" | "image_rewrite" | "covers">): Story[] {
  const playable = children.filter((c) => c.can_play !== false && c.media_content_id);
  const prefix = cfg.strip_prefix ?? commonPrefix(playable.map((c) => c.title));
  return playable.map((c, i) => ({
    id: c.media_content_id,
    n: i + 1,
    title: prefix && c.title.startsWith(prefix) ? c.title.slice(prefix.length) : c.title,
    image: rewriteImage(cfg.covers?.[c.media_content_id] || c.thumbnail, cfg.image_rewrite),
  }));
}

/** Tonight's stories, in list order, skipping anything that isn't one of the album's tracks. */
export function tonight(items: TodoItem[], byId: Map<string, Story>): { item: TodoItem; story: Story }[] {
  return items
    .filter((i) => i.status === "needs_action" && i.description && byId.has(i.description))
    .map((item) => ({ item, story: byId.get(item.description!)! }));
}

/** The uid the moved item should follow (undefined: move to the top), as todo/item/move wants. */
export function previousUid(order: string[], uid: string, to: number): string | undefined {
  const rest = order.filter((u) => u !== uid);
  const at = Math.max(0, Math.min(to, rest.length));
  return at === 0 ? undefined : rest[at - 1];
}

export interface PlayerView {
  /** A story from this album is loaded (playing, paused or buffering). */
  active: boolean;
  playing: boolean;
  story?: Story;
  /** Seconds, at `now`. */
  position?: number;
  duration?: number;
  volume?: number;
}

export function playerView(s: HassEntity | undefined, byId: Map<string, Story>, now = Date.now()): PlayerView {
  if (!s) return { active: false, playing: false };
  const a = s.attributes;
  const story = a.media_content_id ? byId.get(a.media_content_id) : undefined;
  const active = !!story && ["playing", "paused", "buffering"].includes(s.state);
  const playing = active && s.state !== "paused";
  let position: number | undefined = typeof a.media_position === "number" ? a.media_position : undefined;
  if (position !== undefined && playing && a.media_position_updated_at) {
    position += Math.max(0, (now - new Date(a.media_position_updated_at).getTime()) / 1000);
  }
  const duration = typeof a.media_duration === "number" ? a.media_duration : undefined;
  if (position !== undefined && duration) position = Math.min(position, duration);
  return { active, playing, story, position, duration, volume: typeof a.volume_level === "number" ? a.volume_level : undefined };
}

export function mmss(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
