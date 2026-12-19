// Pure state logic for home-dishwasher (Home Connect entities), kept apart from Lit for tests.

import type { HassEntity } from "./ha.ts";

export interface DishwasherProgram {
  /** Home Connect programme key, as the selected-programme select lists it. */
  program: string;
  name?: string;
  /** Second line under the name, e.g. 60°. */
  detail?: string;
}

export interface DishwasherConfig {
  /** Entity id base: sensor.<prefix>_door and so on. Default dishwasher. */
  prefix?: string;
  name?: string;
  programs?: (DishwasherProgram | string)[];
  /** Override any entity id the prefix would give. */
  entities?: Partial<Record<EntityKey, string>>;
  device_id?: string;
}

export type EntityKey =
  | "operation"
  | "door"
  | "selected"
  | "active"
  | "progress"
  | "finish"
  | "remote_start"
  | "connectivity"
  | "salt"
  | "rinse_aid"
  | "stop"
  | "start_in";

export function entityIds(cfg: DishwasherConfig): Record<EntityKey, string> {
  const p = cfg.prefix ?? "dishwasher";
  return {
    operation: `sensor.${p}_operation_state`,
    door: `sensor.${p}_door`,
    selected: `select.${p}_selected_program`,
    active: `select.${p}_active_program`,
    progress: `sensor.${p}_program_progress`,
    finish: `sensor.${p}_remaining_program_time`,
    remote_start: `binary_sensor.${p}_remote_start`,
    connectivity: `binary_sensor.${p}_connectivity`,
    salt: `sensor.${p}_salt_nearly_empty`,
    rinse_aid: `sensor.${p}_rinse_aid_nearly_empty`,
    stop: `button.${p}_stop_programme`,
    start_in: `number.${p}_start_in_relative`,
    ...cfg.entities,
  };
}

const KNOWN: Record<string, string> = {
  intensiv: "Intensive",
  kurz: "Short",
  glas: "Glass",
  night_wash: "Night",
  pre_rinse: "Pre-rinse",
  machine_care: "Machine care",
  quick: "Quick",
  eco: "Eco",
  auto: "Auto",
};

/** dishcare_dishwasher_program_kurz_60 -> { name: "Short", detail: "60°" } */
export function programLabel(key: string): { name: string; detail?: string } {
  const short = key.replace(/^.*_program_/, "");
  const m = /^(.*?)_(\d+)$/.exec(short);
  const base = m ? m[1] : short;
  const n = m ? Number(m[2]) : undefined;
  const name = KNOWN[base] ?? base.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
  // auto_1/2/3 are variants, not temperatures.
  const detail = n !== undefined && n >= 30 ? `${n}°` : undefined;
  return { name, detail };
}

export type ProgramItem = { program: string; name: string; detail?: string };

export function programs(cfg: DishwasherConfig, selectOptions: string[] = []): ProgramItem[] {
  const list = cfg.programs?.length ? cfg.programs : selectOptions;
  return list.map((p) => {
    const o = typeof p === "string" ? { program: p } : p;
    const l = programLabel(o.program);
    return { program: o.program, name: o.name ?? l.name, detail: o.detail ?? l.detail };
  });
}

export type Phase = "offline" | "idle" | "finished" | "scheduled" | "running" | "paused" | "attention" | "error";

export interface DishwasherView {
  phase: Phase;
  /** Starting is possible from this phase (the buttons show). */
  startable: boolean;
  /** Why the start buttons are disabled; undefined when they work. */
  blocked?: string;
  doorOpen: boolean;
  /** 0..1 of the ring, for scheduled and running. */
  frac?: number;
  progress?: number;
  startAt?: Date;
  endsAt?: Date;
  since?: Date;
  activeProgram?: string;
  warnings: string[];
}

const on = (s?: HassEntity) => s?.state === "on";
const present = (s?: HassEntity) => s?.state === "present" || s?.state === "confirmed";

function date(s?: HassEntity): Date | undefined {
  if (!s || s.state === "unavailable" || s.state === "unknown") return undefined;
  const d = new Date(s.state);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

export function dishwasherView(states: Record<string, HassEntity>, ids: Record<EntityKey, string>, now: Date): DishwasherView {
  const op = states[ids.operation];
  const door = states[ids.door]?.state;
  const doorOpen = door === "open";
  const warnings = [present(states[ids.salt]) && "Salt nearly empty", present(states[ids.rinse_aid]) && "Rinse aid nearly empty"].filter((x): x is string => !!x);
  const conn = states[ids.connectivity];
  const base = { doorOpen, warnings, since: op ? new Date(op.last_changed) : undefined };
  const active = states[ids.active]?.state;
  const activeProgram = active && active !== "unknown" && active !== "unavailable" ? active : undefined;

  if (!op || op.state === "unavailable" || (conn && conn.state === "off")) return { ...base, phase: "offline", startable: false };

  switch (op.state) {
    case "run":
    case "pause":
    case "actionrequired": {
      const p = Number(states[ids.progress]?.state);
      const progress = Number.isFinite(p) ? Math.max(0, Math.min(100, p)) : undefined;
      const phase: Phase = op.state === "run" ? "running" : op.state === "pause" ? "paused" : "attention";
      return { ...base, phase, startable: false, progress, frac: progress !== undefined ? progress / 100 : undefined, endsAt: date(states[ids.finish]), activeProgram };
    }
    case "delayedstart": {
      const si = states[ids.start_in];
      const secs = Number(si?.state);
      // The option counts down or stays at the delay that was set: either way last_updated + value is the start.
      const startAt = si && Number.isFinite(secs) && secs > 0 ? new Date(new Date(si.last_updated).getTime() + secs * 1000) : undefined;
      const from = new Date(op.last_changed).getTime();
      const frac = startAt && startAt.getTime() > from ? Math.max(0, Math.min(1, (now.getTime() - from) / (startAt.getTime() - from))) : undefined;
      return { ...base, phase: "scheduled", startable: false, startAt, frac, endsAt: date(states[ids.finish]), activeProgram };
    }
    case "error":
    case "aborting":
      return { ...base, phase: "error", startable: false };
  }

  const phase: Phase = op.state === "finished" ? "finished" : "idle";
  let blocked: string | undefined;
  if (doorOpen) blocked = "Close the door to start";
  else if (states[ids.remote_start] && !on(states[ids.remote_start])) blocked = "Turn on Remote Start on the dishwasher";
  return { ...base, phase, startable: true, blocked };
}

/** Seconds from now until the next local midnight. */
export function secondsToMidnight(now: Date): number {
  const m = new Date(now);
  m.setHours(24, 0, 0, 0);
  return Math.round((m.getTime() - now.getTime()) / 1000);
}

/** 1 h 05, 45 min */
export function shortDuration(ms: number): string {
  const min = Math.max(0, Math.round(ms / 60_000));
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`;
}

/** 2:14 for a ring centre. */
export function clock(ms: number): string {
  const min = Math.max(0, Math.ceil(ms / 60_000));
  return `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;
}
