// Floor plan geometry and the diverging colour classes. Pure, unit tested in test/plan.test.ts.
import { list, type RoomConfig } from "./model.ts";

export type Point = [number, number];

export interface PlanRoom {
  area: string;
  /** Polygon of the room's inside, in plan units (centimetres work well). */
  points: Point[];
  /** Where the label sits. Defaults to the middle of the room's bounding box. */
  label?: Point;
  /** Rectangle [x0, y0, x1, y1] drawn with stair treads. */
  stairs?: [number, number, number, number];
}

export interface PlanOutdoor {
  points: Point[];
  /** "shaft" draws it as a closed void instead of a terrace. */
  kind?: "outdoor" | "shaft";
}

export interface PlanOpening {
  entity: string;
  /** Wall segment [x1, y1, x2, y2], drawn in the middle of the wall. */
  line: [number, number, number, number];
}

export interface PlanFloor {
  name?: string;
  rooms: PlanRoom[];
  outdoor?: PlanOutdoor[];
  openings?: PlanOpening[];
}

export interface PlanConfig {
  /** Wall thickness in plan units. Default 24. */
  wall?: number;
  floors: PlanFloor[];
}

export type Box = { x: number; y: number; w: number; h: number };

export function bbox(points: Point[]): Box {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const [x, y] of points) {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Everything drawn on a floor, padded by the outer wall. */
export function floorBox(floor: PlanFloor, wall: number): Box {
  const pts = [...floor.rooms.flatMap((r) => r.points), ...(floor.outdoor ?? []).flatMap((o) => o.points)];
  for (const o of floor.openings ?? []) pts.push([o.line[0], o.line[1]], [o.line[2], o.line[3]]);
  const b = bbox(pts);
  return { x: b.x - wall, y: b.y - wall, w: b.w + 2 * wall, h: b.h + 2 * wall };
}

export function labelPoint(room: PlanRoom): Point {
  if (room.label) return room.label;
  const b = bbox(room.points);
  return [b.x + b.w / 2, b.y + b.h / 2];
}

/** Rooms narrower or lower than this (in plan units) show their value but not their name. */
export const COMPACT = { w: 200, h: 120 };

export const isCompact = (room: PlanRoom) => {
  const b = bbox(room.points);
  return b.w < COMPACT.w || b.h < COMPACT.h;
};

export const polygon = (points: Point[]) => points.map(([x, y]) => `${x},${y}`).join(" ");

/** Stair treads across the rectangle's shorter side, every `step` units. */
export function treads(r: [number, number, number, number], step = 28): [number, number, number, number][] {
  const [x0, y0, x1, y1] = r;
  const out: [number, number, number, number][] = [];
  if (y1 - y0 >= x1 - x0) for (let y = y0 + step; y < y1; y += step) out.push([x0, y, x1, y]);
  else for (let x = x0 + step; x < x1; x += step) out.push([x, y0, x, y1]);
  return out;
}

// ------------------------------------------------------------ diverging classes

export type PlanMeasure = "temperature" | "humidity";

/**
 * Comfort band plus three classes on each side. `high` says which colour arm the
 * values above the band use: warm for temperature, cool (humid) for humidity.
 */
export const SCALE: Record<PlanMeasure, { comfort: [number, number]; step: number; low: string; high: string; highArm: "warm" | "cool" }> = {
  temperature: { comfort: [20, 24], step: 1.5, low: "Cold", high: "Hot", highArm: "warm" },
  humidity: { comfort: [40, 60], step: 5, low: "Dry", high: "Humid", highArm: "cool" },
};

/** -3..3: 0 inside the comfort band, ±1..3 for each `step` outside it. */
export function classify(v: number, m: PlanMeasure): number {
  const { comfort, step } = SCALE[m];
  if (v > comfort[1]) return Math.min(3, Math.ceil((v - comfort[1]) / step - 1e-9));
  if (v < comfort[0]) return -Math.min(3, Math.ceil((comfort[0] - v) / step - 1e-9));
  return 0;
}

/** CSS variable of a class, e.g. --plan-warm-2; neutral is --plan-mid. */
export function classColor(c: number, m: PlanMeasure): string {
  if (c === 0) return "var(--plan-mid)";
  const highArm = SCALE[m].highArm;
  const arm = c > 0 ? highArm : highArm === "warm" ? "cool" : "warm";
  return `var(--plan-${arm}-${Math.abs(c)})`;
}

/** Class boundaries from low to high, for the legend's ticks. */
export function boundaries(m: PlanMeasure): number[] {
  const { comfort, step } = SCALE[m];
  return [comfort[0] - 2 * step, comfort[0] - step, comfort[0], comfort[1], comfort[1] + step, comfort[1] + 2 * step];
}

/** Every entity the plan shows, for shouldUpdate. */
export function planWatched(plan: PlanConfig | undefined, rooms: RoomConfig[]): string[] {
  if (!plan) return [];
  const areas = new Set(plan.floors.flatMap((f) => f.rooms.map((r) => r.area)));
  return [
    ...plan.floors.flatMap((f) => (f.openings ?? []).map((o) => o.entity)),
    ...rooms.filter((r) => areas.has(r.area)).flatMap((r) => [...list(r.temperature), ...list(r.humidity), ...(r.lights ?? []), ...(r.climate ?? []), ...(r.openings ?? [])]),
  ];
}
