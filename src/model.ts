// Pure state logic: no DOM, no Lit. Unit tested in test/model.test.ts.
import type { ActionConfig, HassEntity } from "./ha.ts";
import type { PlanConfig } from "./plan.ts";

export type States = Record<string, HassEntity>;
const UNAVAILABLE = new Set(["unavailable", "unknown"]);
const ok = (s?: HassEntity): s is HassEntity => !!s && !UNAVAILABLE.has(s.state);

export interface ExtraConfig {
  title?: string;
  cards: Record<string, unknown>[];
}

export interface RoomConfig {
  area: string;
  name?: string;
  icon?: string;
  floor?: string;
  /** First available one wins, so a backup sensor can be listed after the main one. */
  temperature?: string | string[];
  humidity?: string | string[];
  lights?: string[];
  /** Toggled by the light button on the room tile. Defaults to all `lights`. */
  light_group?: string;
  scenes?: string[];
  climate?: string[];
  /** Media players. `{ entity, card }` shows that card instead of the tile while it plays or is paused. */
  media?: (string | MediaItem)[];
  /** Filled in by normalizeRoom from `media` items that have a card. */
  media_cards?: Record<string, Record<string, unknown>>;
  openings?: string[];
  sensors?: string[];
  /** Titled tile groups, e.g. an appliance's sensors and scripts. */
  groups?: { title: string; entities: string[] }[];
  extras?: ExtraConfig[];
}

export interface MediaItem {
  entity: string;
  card?: Record<string, unknown>;
}

/** Splits `media` into plain ids plus `media_cards`, so the rest of the code sees string ids only. */
export function normalizeRoom(room: RoomConfig): Omit<RoomConfig, "media"> & { media: string[] } {
  const cards: Record<string, Record<string, unknown>> = { ...(room.media_cards ?? {}) };
  const media = (room.media ?? []).map((m) => {
    if (typeof m === "string") return m;
    if (m.card) cards[m.entity] = m.card;
    return m.entity;
  });
  return { ...room, media, media_cards: cards };
}

export type Severity = "critical" | "warning" | "info" | "active";

export interface AlertConfig {
  type: "any_on" | "state" | "battery" | "offline";
  name?: string;
  message?: string;
  icon?: string;
  severity?: Severity;
  entity?: string;
  entities?: string[];
  state?: string | string[];
  /** Sensor with a 0-100 percentage. */
  progress?: string;
  /** Timestamp sensor for when it finishes. */
  end?: string;
  /** Minutes-remaining sensor, used when there is no `end`. */
  remaining?: string;
  threshold?: number;
  tap?: ActionConfig | { action: "offline-list" };
  dismiss?: ActionConfig;
}

export interface ActionItem {
  name: string;
  icon?: string;
  tap: ActionConfig;
  confirm?: boolean | string;
  /** Highlight the button while this entity is on. */
  entity?: string;
}

export interface HomeConfig {
  weather?: string;
  people?: string[];
  calendars?: string[];
  todos?: string[];
  actions?: ActionItem[];
  alerts?: AlertConfig[];
  power?: string;
  floors?: { id: string; name?: string }[];
  /** Display names by entity id, used everywhere the entity is shown. */
  names?: Record<string, string>;
  /** Floor plan geometry for home-floorplan and the Climate sheet. */
  plan?: PlanConfig;
  rooms: RoomConfig[];
}

export const list = (v?: string | string[]): string[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

export function firstAvailable(states: States, ids?: string | string[]): HassEntity | undefined {
  for (const id of list(ids)) {
    const s = states[id];
    if (ok(s) && Number.isFinite(Number(s.state))) return s;
  }
  return undefined;
}

export const isOn = (s?: HassEntity) => s?.state === "on";
export const isOpen = (s?: HassEntity) => s?.state === "on";
export const MEDIA_ACTIVE = new Set(["playing", "on", "buffering"]);
export const isMediaActive = (s?: HassEntity) => !!s && MEDIA_ACTIVE.has(s.state);
export const isClimateActive = (s?: HassEntity) => ok(s) && s.state !== "off";

export interface RoomStatus {
  temperature?: number;
  humidity?: number;
  lightsOn: string[];
  lights: string[];
  open: string[];
  media: string[];
  /** "Playing", "TV on" or "On" when any media player is active. */
  mediaLabel?: string;
  climate: string[];
  offline: string[];
}

export function roomStatus(states: States, room: RoomConfig): RoomStatus {
  const t = firstAvailable(states, room.temperature);
  const h = firstAvailable(states, room.humidity);
  const lights = (room.lights ?? []).filter((id) => states[id]);
  const media = normalizeRoom(room).media.filter((id) => isMediaActive(states[id]));
  const mediaLabel = !media.length
    ? undefined
    : media.some((id) => states[id].state === "playing")
      ? "Playing"
      : media.some((id) => ["tv", "receiver"].includes(states[id].attributes.device_class))
        ? "TV on"
        : "On";
  const watched = [...lights, ...(room.openings ?? []), ...list(room.temperature).slice(0, 1), ...list(room.humidity).slice(0, 1)];
  return {
    temperature: t ? Number(t.state) : undefined,
    humidity: h ? Number(h.state) : undefined,
    lights,
    lightsOn: lights.filter((id) => isOn(states[id])),
    open: (room.openings ?? []).filter((id) => isOpen(states[id])),
    media,
    mediaLabel,
    climate: (room.climate ?? []).filter((id) => isClimateActive(states[id])),
    offline: watched.filter((id) => states[id] && UNAVAILABLE.has(states[id].state)),
  };
}

/** One line for a room tile, most important first. */
export function roomLine(st: RoomStatus, climateLabel?: (id: string) => string): string {
  const parts: string[] = [];
  if (st.climate.length && climateLabel) parts.push(climateLabel(st.climate[0]));
  if (st.lightsOn.length) parts.push(st.lightsOn.length === st.lights.length && st.lights.length > 1 ? "All lights on" : `${st.lightsOn.length} light${st.lightsOn.length > 1 ? "s" : ""} on`);
  if (st.open.length) parts.push(`${st.open.length} open`);
  if (st.media.length) parts.push(st.mediaLabel ?? "Playing");
  return parts.join(" · ");
}

export interface Summary {
  lightsOn: { room: RoomConfig; ids: string[] }[];
  lightsOnCount: number;
  tempMin?: number;
  tempMax?: number;
  climateOn: string[];
  open: string[];
  media: string[];
  playing: string[];
  offline: string[];
}

export function summarize(states: States, rooms: RoomConfig[]): Summary {
  const s: Summary = { lightsOn: [], lightsOnCount: 0, climateOn: [], open: [], media: [], playing: [], offline: [] };
  const temps: number[] = [];
  const seen = new Set<string>();
  for (const room of rooms) {
    const st = roomStatus(states, room);
    const onHere = st.lightsOn.filter((id) => !seen.has(id));
    onHere.forEach((id) => seen.add(id));
    if (onHere.length) s.lightsOn.push({ room, ids: onHere });
    s.lightsOnCount += onHere.length;
    if (st.temperature !== undefined) temps.push(st.temperature);
    s.climateOn.push(...st.climate);
    s.open.push(...st.open);
    s.media.push(...st.media.filter((id) => !s.media.includes(id)));
    s.offline.push(...st.offline.filter((id) => !s.offline.includes(id)));
  }
  s.playing = s.media.filter((id) => states[id].state === "playing");
  if (temps.length) {
    s.tempMin = Math.min(...temps);
    s.tempMax = Math.max(...temps);
  }
  return s;
}

export interface Alert {
  key: string;
  title: string;
  message?: string;
  icon: string;
  severity: Severity;
  entity?: string;
  entities?: string[];
  progress?: number;
  endsAt?: Date;
  tap?: AlertConfig["tap"];
  dismiss?: ActionConfig;
}

const SEVERITY_ORDER: Record<Severity, number> = { critical: 0, warning: 1, active: 2, info: 3 };

function friendly(states: States, id: string): string {
  return states[id]?.attributes.friendly_name ?? id;
}

/** Strips a shared device prefix ("Water Leakage Sensor Bathroom Moisture" -> "Bathroom Moisture"). */
export function shortName(full: string): string {
  return full
    .replace(/^(Door\/Window Sensor|Water Leakage Sensor|Temp & Humidity|Power Plug)\s*-?\s*/i, "")
    .replace(/\s+(Opening|Moisture)$/i, "")
    .trim();
}

function endTime(states: States, a: AlertConfig, now: Date): Date | undefined {
  if (a.end) {
    const s = states[a.end];
    if (ok(s)) {
      const d = new Date(s.state);
      if (!Number.isNaN(d.getTime()) && d > now) return d;
    }
  }
  if (a.remaining) {
    const s = states[a.remaining];
    const n = ok(s) ? Number(s.state) : NaN;
    if (Number.isFinite(n) && n > 0) return new Date(now.getTime() + n * 60_000);
  }
  return undefined;
}

export function evaluateAlerts(states: States, alerts: AlertConfig[], now = new Date()): Alert[] {
  const out: Alert[] = [];
  alerts.forEach((a, i) => {
    const key = `${a.type}-${i}`;
    switch (a.type) {
      case "any_on": {
        const on = (a.entities ?? []).filter((id) => states[id]?.state === "on");
        if (!on.length) return;
        out.push({
          key,
          title: a.name ?? "Alert",
          message: a.message ?? on.map((id) => shortName(friendly(states, id))).join(", "),
          icon: a.icon ?? "mdi:alert",
          severity: a.severity ?? "critical",
          entities: on,
          entity: on[0],
          tap: a.tap,
        });
        return;
      }
      case "state": {
        const s = a.entity ? states[a.entity] : undefined;
        if (!s || !list(a.state ?? "on").includes(s.state)) return;
        const p = a.progress ? Number(states[a.progress]?.state) : NaN;
        out.push({
          key,
          title: a.name ?? friendly(states, a.entity!),
          message: a.message,
          icon: a.icon ?? "mdi:information",
          severity: a.severity ?? "active",
          entity: a.entity,
          progress: Number.isFinite(p) ? Math.max(0, Math.min(100, p)) : undefined,
          endsAt: endTime(states, a, now),
          tap: a.tap,
          dismiss: a.dismiss,
        });
        return;
      }
      case "battery": {
        const threshold = a.threshold ?? 15;
        const low = Object.values(states).filter((s) => {
          if (s.attributes.device_class !== "battery") return false;
          if (s.entity_id.startsWith("binary_sensor.")) return s.state === "on";
          if (!s.entity_id.startsWith("sensor.") || !ok(s)) return false;
          const n = Number(s.state);
          return Number.isFinite(n) && n <= threshold;
        });
        if (!low.length) return;
        low.sort((x, y) => Number(x.state) - Number(y.state));
        out.push({
          key,
          title: a.name ?? (low.length === 1 ? "Low battery" : `${low.length} low batteries`),
          message: low
            .slice(0, 3)
            .map((s) => `${shortName(friendly(states, s.entity_id)).replace(/\s*(Low )?Battery$/i, "")}${s.entity_id.startsWith("sensor.") ? ` ${Math.round(Number(s.state))}%` : ""}`)
            .join(", ") + (low.length > 3 ? ` +${low.length - 3}` : ""),
          icon: a.icon ?? "mdi:battery-alert-variant-outline",
          severity: a.severity ?? "warning",
          entities: low.map((s) => s.entity_id),
          entity: low[0].entity_id,
          tap: a.tap ?? { action: "offline-list" },
        });
        return;
      }
      case "offline": {
        const off = (a.entities ?? []).filter((id) => states[id] && UNAVAILABLE.has(states[id].state));
        if (!off.length) return;
        out.push({
          key,
          title: a.name ?? (off.length === 1 ? "1 sensor offline" : `${off.length} sensors offline`),
          message: a.message ?? off.slice(0, 3).map((id) => shortName(friendly(states, id))).join(", ") + (off.length > 3 ? ` +${off.length - 3}` : ""),
          icon: a.icon ?? "mdi:access-point-network-off",
          severity: a.severity ?? "info",
          entities: off,
          entity: off[0],
          tap: a.tap ?? { action: "offline-list" },
        });
        return;
      }
    }
  });
  return out.sort((x, y) => SEVERITY_ORDER[x.severity] - SEVERITY_ORDER[y.severity]);
}

export function greeting(d: Date): string {
  const h = d.getHours();
  if (h < 5) return "Good night";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

/** "in 25 min", "in 2 h 5 min". */
export function untilText(end: Date, now: Date): string {
  const min = Math.max(0, Math.round((end.getTime() - now.getTime()) / 60_000));
  if (min < 60) return `${min} min left`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min left` : `${h} h left`;
}

export function groupByFloor<T extends { floor?: string }>(rooms: T[], order: string[]): { floor: string; rooms: T[] }[] {
  const groups = new Map<string, T[]>();
  for (const r of rooms) {
    const f = r.floor ?? "";
    if (!groups.has(f)) groups.set(f, []);
    groups.get(f)!.push(r);
  }
  const rank = (f: string) => {
    const i = order.indexOf(f);
    return i === -1 ? order.length : i;
  };
  return [...groups.entries()].sort((a, b) => rank(a[0]) - rank(b[0])).map(([floor, rooms]) => ({ floor, rooms }));
}
