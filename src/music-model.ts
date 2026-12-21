// Pure logic for home-music (whole-house music: group rooms, move the music, pinned playlists), kept apart from Lit for tests.

import type { HassEntity } from "./ha.ts";

export interface SpeakerConfig {
  /** A Music Assistant player, e.g. media_player.bathroom. */
  entity: string;
  name?: string;
  /** Floor id; default: the floor of the entity's area. */
  floor?: string;
  /**
   * Ways this speaker can be grouped, e.g. [sonos, airplay]. Speakers group only when every
   * one in the group shares one of them. Leave out for a speaker that groups with any.
   */
  links?: string[];
  /** false: left out of "Whole floor" (a child's room, say). Default true. */
  whole_floor?: boolean;
}

export interface PlaylistConfig {
  /** Music Assistant URI, e.g. library://playlist/12, or a station: radiobrowser://radio/<id>. */
  uri: string;
  name?: string;
  image?: string;
}

export interface MusicConfig {
  /** The speakers, in the order shown. Default: every Music Assistant player. */
  speakers?: (string | SpeakerConfig)[];
  /** Pinned playlists, or radio stations. */
  playlists?: (string | PlaylistConfig)[];
  /** Shuffle a playlist when starting it. Default true. */
  shuffle?: boolean;
  /** Room picked when nothing plays and none was used on this device yet. */
  default_room?: string;
  /** Rewrites the start of artwork addresses, e.g. {"http://192.168.1.10:8095": "https://music.example"}. */
  image_rewrite?: Record<string, string>;
  title?: string;
}

export interface Speaker {
  entity: string;
  name: string;
  floor: string;
  links?: string[];
  wholeFloor: boolean;
}

export interface Playlist {
  uri: string;
  name: string;
  image?: string;
}

/** A group of speakers playing one queue; a single speaker is a group of one. */
export interface Session {
  leader: string;
  members: string[];
  state: "playing" | "paused" | "idle";
  title?: string;
  artist?: string;
  album?: string;
}

export interface Call {
  domain: string;
  service: string;
  data?: Record<string, unknown>;
  target: { entity_id: string | string[] };
}

export function normalizeSpeaker(s: string | SpeakerConfig): SpeakerConfig {
  return typeof s === "string" ? { entity: s } : s;
}

export function normalizePlaylist(p: string | PlaylistConfig): PlaylistConfig {
  return typeof p === "string" ? { uri: p } : p;
}

/** Leader first, as Music Assistant reports it on every member. */
export function groupOf(id: string, s?: HassEntity): string[] {
  const g = (s?.attributes.group_members as string[] | undefined) ?? [];
  return g.length > 1 ? g : [id];
}

function sessionState(s?: HassEntity): Session["state"] {
  return s?.state === "playing" ? "playing" : s?.state === "paused" ? "paused" : "idle";
}

/** Every group (or lone speaker) among the speakers, leaders only, playing first. */
export function sessions(states: Record<string, HassEntity>, speakers: string[]): Session[] {
  const known = new Set(speakers);
  const seen = new Set<string>();
  const out: Session[] = [];
  for (const id of speakers) {
    const g = groupOf(id, states[id]);
    const leader = g[0];
    if (seen.has(leader)) continue;
    seen.add(leader);
    const s = states[leader];
    out.push({
      leader,
      members: g.filter((m) => known.has(m) || m === leader),
      state: sessionState(s),
      title: s?.attributes.media_title,
      artist: s?.attributes.media_artist,
      album: s?.attributes.media_album_name,
    });
  }
  const rank = { playing: 0, paused: 1, idle: 2 };
  return out.sort((a, b) => rank[a.state] - rank[b.state]);
}

/** The music the card is about: the one asked for while it still plays, else the first playing (or paused) one. */
export function current(all: Session[], focus?: string): Session | undefined {
  const active = all.filter((s) => s.state !== "idle");
  return active.find((s) => s.leader === focus || s.members.includes(focus ?? "")) ?? active[0];
}

/** Links every speaker in the list shares; undefined when none of them is limited. */
export function sharedLinks(list: Speaker[]): string[] | undefined {
  let out: string[] | undefined;
  for (const s of list) {
    if (!s.links) continue;
    out = out ? out.filter((l) => s.links!.includes(l)) : [...s.links];
  }
  return out;
}

/**
 * Why the speaker can't join the group: the members it has no link in common with
 * (empty when it can join, or when the group as a whole is the problem: see `canJoin`).
 */
export function blockers(s: Speaker, group: Speaker[]): Speaker[] {
  if (!s.links) return [];
  return group.filter((g) => g.entity !== s.entity && g.links && !g.links.some((l) => s.links!.includes(l)));
}

export function canJoin(s: Speaker, group: Speaker[]): boolean {
  const shared = sharedLinks(group.filter((g) => g.entity !== s.entity));
  if (!shared || !s.links) return true;
  return shared.some((l) => s.links!.includes(l));
}

const call = (domain: string, service: string, entity: string | string[], data?: Record<string, unknown>): Call => ({
  domain,
  service,
  target: { entity_id: entity },
  ...(data ? { data } : {}),
});

/** Add rooms to the music. */
export function addCalls(session: Session, rooms: string[]): Call[] {
  const add = rooms.filter((r) => !session.members.includes(r));
  return add.length ? [call("media_player", "join", session.leader, { group_members: add })] : [];
}

/**
 * Take a room out. Music Assistant hands the queue to a remaining member when the room
 * that started it leaves; the last room pauses.
 */
export function removeCalls(session: Session, room: string): Call[] {
  if (!session.members.includes(room)) return [];
  if (session.members.length === 1) return [call("media_player", "media_pause", room)];
  return [call("media_player", "unjoin", room)];
}

/** The music continues in this room only: the rest leave, and the queue moves here if it isn't here. */
export function onlyHereCalls(session: Session, room: string): Call[] {
  const others = session.members.filter((m) => m !== session.leader && m !== room);
  const out = others.length ? [call("media_player", "unjoin", others)] : [];
  if (room === session.leader) return out;
  return [...out, call("music_assistant", "transfer_queue", room, { source_player: session.leader, auto_play: session.state === "playing" })];
}

/** What a Music Assistant URI points at: library://radio/1 is a radio station. Default playlist. */
export function mediaType(uri: string): string {
  const m = /^[\w-]+:\/\/(artist|album|track|playlist|radio|podcast|audiobook|folder)\//.exec(uri);
  return m ? m[1] : "playlist";
}

/** Start a playlist (or station) on the rooms: group them under the first, then play there. */
export function playCalls(rooms: string[], uri: string, shuffle = true, groupedAlready: string[] = []): Call[] {
  if (!rooms.length) return [];
  const type = mediaType(uri);
  const [leader, ...rest] = rooms;
  const out: Call[] = [];
  const join = rest.filter((r) => !groupedAlready.includes(r));
  if (join.length) out.push(call("media_player", "join", leader, { group_members: join }));
  if (type !== "radio" && type !== "track") out.push(call("media_player", "shuffle_set", leader, { shuffle }));
  out.push(call("music_assistant", "play_media", leader, { media_id: uri, media_type: type, enqueue: "replace" }));
  return out;
}

/** Rooms "Whole floor" adds: on the floor, not opted out, and able to join the group as it grows. */
export function floorRooms(floorSpeakers: Speaker[], group: Speaker[]): Speaker[] {
  const out: Speaker[] = [];
  const g = [...group];
  for (const s of floorSpeakers) {
    if (!s.wholeFloor || g.some((x) => x.entity === s.entity)) continue;
    if (!canJoin(s, g)) continue;
    g.push(s);
    out.push(s);
  }
  return out;
}

/** Toggle a room in the picked set (nothing playing), dropping picks it can't group with. */
export function togglePick(picked: string[], room: Speaker, all: Speaker[]): string[] {
  if (picked.includes(room.entity)) return picked.filter((p) => p !== room.entity);
  const byId = new Map(all.map((s) => [s.entity, s]));
  const keep: Speaker[] = [room];
  for (const p of picked) {
    const s = byId.get(p);
    if (s && canJoin(s, keep)) keep.push(s);
  }
  return [...keep.slice(1).map((s) => s.entity), room.entity];
}

export function percent(v: unknown): number | undefined {
  return typeof v === "number" && Number.isFinite(v) ? Math.round(v * 100) : undefined;
}

/** "Bathroom + Bedroom", "Bathroom + 3 rooms". */
export function roomsLabel(names: string[]): string {
  if (!names.length) return "";
  if (names.length <= 2) return names.join(" + ");
  return `${names[0]} + ${names.length - 1} rooms`;
}
