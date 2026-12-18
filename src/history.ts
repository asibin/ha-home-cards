import type { Hass } from "./ha.ts";

/** One recorded state: time in ms, raw state string. */
export interface Sample {
  t: number;
  s: string;
}

interface Entry {
  at: number;
  start: number;
  samples: Sample[];
}

const cache = new Map<string, Entry>();
const inflight = new Map<string, Promise<void>>();
const MAX_AGE = 5 * 60_000;

/**
 * Recorded states for the last `hours`, cached for 5 minutes and shared by every
 * chart. One websocket call fetches all ids that are missing or stale.
 */
export async function history(hass: Hass, ids: string[], hours = 24): Promise<Record<string, Sample[]>> {
  const now = Date.now();
  const start = now - hours * 3_600_000;
  const stale = ids.filter((id) => {
    const e = cache.get(id);
    return !e || now - e.at > MAX_AGE || e.start > start + 60_000;
  });
  const missing = stale.filter((id) => !inflight.has(id));
  if (missing.length) {
    const job = hass
      .callWS<Record<string, { s: string; lu: number }[]>>({
        type: "history/history_during_period",
        start_time: new Date(start).toISOString(),
        end_time: new Date(now).toISOString(),
        entity_ids: missing,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      })
      .then((res) => {
        for (const id of missing) {
          cache.set(id, { at: Date.now(), start, samples: (res[id] ?? []).map((x) => ({ t: x.lu * 1000, s: x.s })) });
        }
      })
      .catch(() => {
        for (const id of missing) cache.set(id, { at: Date.now(), start, samples: [] });
      })
      .finally(() => missing.forEach((id) => inflight.delete(id)));
    missing.forEach((id) => inflight.set(id, job));
  }
  await Promise.all(stale.map((id) => inflight.get(id)).filter(Boolean));
  const out: Record<string, Sample[]> = {};
  for (const id of ids) {
    const e = cache.get(id);
    out[id] = e ? e.samples.filter((x) => x.t >= start) : [];
    // The live state is newer than the cached history.
    const live = hass.states[id];
    if (live) out[id] = [...out[id], { t: now, s: live.state }];
  }
  return out;
}

/**
 * Numeric series on `n` equal buckets from `start` to `end`: each bucket holds the
 * average of the readings inside it, or the last reading before it (sensors only
 * report changes). Null where nothing is known yet or the sensor was offline.
 */
export function buckets(samples: Sample[], start: number, end: number, n: number): (number | null)[] {
  const out: (number | null)[] = new Array(n).fill(null);
  const step = (end - start) / n;
  let i = 0;
  let last: number | null = null;
  for (let b = 0; b < n; b++) {
    const b0 = start + b * step;
    const b1 = b0 + step;
    let sum = 0;
    let count = 0;
    while (i < samples.length && samples[i].t < b1) {
      const v = Number(samples[i].s);
      const valid = samples[i].s !== "" && Number.isFinite(v);
      if (samples[i].t >= b0 && valid) {
        sum += v;
        count++;
      }
      last = valid ? v : null;
      i++;
    }
    out[b] = count ? sum / count : last;
  }
  return out;
}

/** Spans where `active(state)` held, clipped to [start, end]. */
export function spans(samples: Sample[], start: number, end: number, active: (s: string) => boolean): [number, number][] {
  const out: [number, number][] = [];
  let open: number | null = null;
  for (const x of samples) {
    const on = active(x.s);
    if (on && open === null) open = Math.max(start, x.t);
    if (!on && open !== null) {
      out.push([open, Math.min(end, x.t)]);
      open = null;
    }
  }
  if (open !== null) out.push([open, end]);
  return out.filter(([a, b]) => b > a);
}

export function extent(series: (number | null)[][], pad = 0.5): [number, number] | undefined {
  let lo = Infinity;
  let hi = -Infinity;
  for (const s of series) for (const v of s) if (v !== null) (lo = Math.min(lo, v)), (hi = Math.max(hi, v));
  if (!Number.isFinite(lo)) return undefined;
  if (hi - lo < 2) {
    const mid = (hi + lo) / 2;
    (lo = mid - 1), (hi = mid + 1);
  }
  return [lo - pad, hi + pad];
}

/** SVG path for a 0..100 x 0..h box; gaps (null) break the line. */
export function linePath(values: (number | null)[], domain: [number, number], h: number): string {
  const [lo, hi] = domain;
  const n = values.length;
  let d = "";
  let pen = false;
  values.forEach((v, i) => {
    if (v === null) {
      pen = false;
      return;
    }
    const x = n === 1 ? 100 : (i / (n - 1)) * 100;
    const y = h - ((v - lo) / (hi - lo)) * h;
    d += `${pen ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
    pen = true;
  });
  return d;
}

/** Closed area under the line (to the bottom), for the 10% wash. */
export function areaPath(values: (number | null)[], domain: [number, number], h: number): string {
  const [lo, hi] = domain;
  const n = values.length;
  const parts: string[] = [];
  let run: string[] = [];
  let x0 = 0;
  let x1 = 0;
  const flush = () => {
    if (run.length > 1) parts.push(`M${x0.toFixed(2)},${h}L${run.join("L")}L${x1.toFixed(2)},${h}Z`);
    run = [];
  };
  values.forEach((v, i) => {
    const x = n === 1 ? 100 : (i / (n - 1)) * 100;
    if (v === null) return flush();
    if (!run.length) x0 = x;
    x1 = x;
    run.push(`${x.toFixed(2)},${(h - ((v - lo) / (hi - lo)) * h).toFixed(2)}`);
  });
  flush();
  return parts.join("");
}
