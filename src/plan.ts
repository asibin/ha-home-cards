// Floor plan geometry and the diverging colour classes. Pure, unit tested in test/plan.test.ts.
import { list, type RoomConfig } from "./model.ts";

export type Point = [number, number];
export type Rect = [number, number, number, number];
export type Material = "wood" | "tile" | "none";

export interface PlanRoom {
  area: string;
  /** Polygon of the room's inside, in plan units (centimetres work well). */
  points: Point[];
  /** Where the label sits. Defaults to the middle of the room's bounding box. */
  label?: Point;
  /** Floor texture under the colour. Default wood. */
  material?: Material;
  /** Area whose temperature and humidity colour this room, for a sensor that covers two rooms. Default `area`. */
  climate?: string;
}

/** Terrace, balcony or loggia: drawn as decking, not coloured. */
export interface PlanOutdoor {
  points: Point[];
}

/**
 * A door leaf drawn open: `hinge` on the room side of the wall, `open` the leaf's
 * tip when open (into the room it swings into), `closed` its tip when shut.
 * The wall is cut between hinge and closed, `wall` deep, away from the swing.
 */
export interface PlanDoor {
  hinge: Point;
  open: Point;
  closed: Point;
  wall?: number;
  /** Contact sensor: the door turns orange while it is on. */
  entity?: string;
}

export interface PlanWindow {
  /** Segment along the middle of the wall [x1, y1, x2, y2]. */
  line: Rect;
  /** Wall thickness here. Default the plan's `wall`. */
  wall?: number;
  entity?: string;
}

export interface PlanStairs {
  /** Rectangle [x0, y0, x1, y1] of the flight. */
  rect: Rect;
  /** Direction of travel up the stairs: n, s, e or w. Default s. */
  up?: "n" | "s" | "e" | "w";
  /** Dashed: the flight runs overhead (e.g. above a cupboard). */
  above?: boolean;
  /** Draw the walking line with an arrow. Default true unless `above`. */
  arrow?: boolean;
  /** Turning steps: tread edges fan out from `pivot` (the inside corner of the turn) to each point in `to`. */
  winders?: { pivot: Point; to: Point[] };
  /** Walking line as a polyline, bottom to top, when the flight turns. */
  walk?: Point[];
}

export interface PlanFloor {
  name?: string;
  /** Outside face of the building's walls. Without it, walls are drawn around each room. */
  outline?: Point[];
  rooms: PlanRoom[];
  outdoor?: PlanOutdoor[];
  doors?: PlanDoor[];
  windows?: PlanWindow[];
  /** Openings without a door [x0, y0, x1, y1], cut out of the walls. */
  passages?: Rect[];
  stairs?: PlanStairs[];
}

export interface PlanConfig {
  /** Default wall thickness in plan units. Default 24. */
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

/** Everything drawn on a floor, plus a margin for the shadow and outer walls. */
export function floorBox(floor: PlanFloor, wall: number): Box {
  const pts: Point[] = [...(floor.outline ?? []), ...floor.rooms.flatMap((r) => r.points), ...(floor.outdoor ?? []).flatMap((o) => o.points)];
  for (const w of floor.windows ?? []) pts.push([w.line[0], w.line[1]], [w.line[2], w.line[3]]);
  const b = bbox(pts);
  const pad = floor.outline ? wall / 2 : wall;
  return { x: b.x - pad, y: b.y - pad, w: b.w + 2 * pad, h: b.h + 2 * pad };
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

export const polygon = (points: Point[]) => points.map(([x, y]) => `${round(x)},${round(y)}`).join(" ");
const round = (v: number) => Math.round(v * 10) / 10;

const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const len = (v: Point) => Math.hypot(v[0], v[1]);
const scale = (v: Point, k: number): Point => [v[0] * k, v[1] * k];
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];

/** The wall cut-out for a door: hinge to closed tip, `wall` deep on the side away from the swing. */
export function doorGap(d: PlanDoor, wall: number): Point[] {
  const v = sub(d.open, d.hinge);
  const back = scale(v, -(d.wall ?? wall) / (len(v) || 1));
  return [d.hinge, d.closed, add(d.closed, back), add(d.hinge, back)];
}

/** Leaf and swing: line hinge -> open tip, quarter arc open tip -> closed tip. */
export function doorPaths(d: PlanDoor): { leaf: string; arc: string } {
  const a = sub(d.open, d.hinge);
  const b = sub(d.closed, d.hinge);
  const r = len(a);
  const sweep = a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0;
  const p = (q: Point) => `${round(q[0])},${round(q[1])}`;
  return { leaf: `M${p(d.hinge)}L${p(d.open)}`, arc: `M${p(d.open)}A${round(r)},${round(r)} 0 0 ${sweep} ${p(d.closed)}` };
}

/** A window as a rectangle across the wall. */
export function windowRect(w: PlanWindow, wall: number): Point[] {
  const [x1, y1, x2, y2] = w.line;
  const d: Point = [x2 - x1, y2 - y1];
  const n = scale([-d[1], d[0]], (w.wall ?? wall) / 2 / (len(d) || 1));
  return [add([x1, y1], n), add([x2, y2], n), sub([x2, y2], n), sub([x1, y1], n)];
}

/** Stair treads across the direction of travel, every `step` units; winders fan from their pivot. */
export function treads(s: PlanStairs, step = 25): Rect[] {
  if (s.winders) return s.winders.to.map(([x, y]) => [s.winders!.pivot[0], s.winders!.pivot[1], x, y]);
  const [x0, y0, x1, y1] = s.rect;
  const out: Rect[] = [];
  const vertical = (s.up ?? "s") === "n" || (s.up ?? "s") === "s";
  if (vertical) for (let y = y0 + step; y < y1 - 1; y += step) out.push([x0, y, x1, y]);
  else for (let x = x0 + step; x < x1 - 1; x += step) out.push([x, y0, x, y1]);
  return out;
}

/** Walking line, bottom to top: the configured polyline, or through the middle of the flight. */
export function walkPoints(s: PlanStairs): Point[] {
  if (s.walk?.length) return s.walk;
  const [x1, y1, x2, y2] = walkLine(s);
  return [
    [x1, y1],
    [x2, y2],
  ];
}

export function walkLine(s: PlanStairs): Rect {
  const [x0, y0, x1, y1] = s.rect;
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  switch (s.up ?? "s") {
    case "n":
      return [cx, y1, cx, y0];
    case "e":
      return [x0, cy, x1, cy];
    case "w":
      return [x1, cy, x0, cy];
    default:
      return [cx, y0, cx, y1];
  }
}

export const rectPoints = ([x0, y0, x1, y1]: Rect): Point[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

/** Polygon area in square plan units (shoelace). */
export function area(points: Point[]): number {
  let a = 0;
  points.forEach(([x, y], i) => {
    const [x2, y2] = points[(i + 1) % points.length];
    a += x * y2 - x2 * y;
  });
  return Math.abs(a) / 2;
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
  const areas = new Set(plan.floors.flatMap((f) => f.rooms.flatMap((r) => [r.area, r.climate ?? r.area])));
  return [
    ...plan.floors.flatMap((f) => [...(f.doors ?? []), ...(f.windows ?? [])].map((o) => o.entity).filter((e): e is string => !!e)),
    ...rooms.filter((r) => areas.has(r.area)).flatMap((r) => [...list(r.temperature), ...list(r.humidity), ...(r.lights ?? []), ...(r.climate ?? []), ...(r.openings ?? [])]),
  ];
}
