import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";
import { formatTime, haptic, isAvailable, type Hass } from "./ha.ts";
import { areaPath, buckets, extent, history, linePath, spans, type Sample } from "./history.ts";
import { firstAvailable, list, type RoomConfig } from "./model.ts";
import { shared, tokens } from "./styles.ts";

const HOURS = 24;
const N = 96; // 15-minute buckets

export type Measure = "temperature" | "humidity";

export const MEASURE: Record<Measure, { label: string; color: string; unit: string; digits: number; comfort: [number, number] }> = {
  temperature: { label: "Temperature", color: "var(--hc-orange)", unit: "°", digits: 1, comfort: [20, 24] },
  humidity: { label: "Humidity", color: "var(--hc-blue)", unit: "%", digits: 0, comfort: [40, 60] },
};

/** The Temperature / Humidity choice, shared so the plan and the room charts switch together. */
const measureListeners = new Set<(m: Measure) => void>();
export const climateMeasure = {
  value: "temperature" as Measure,
  set(m: Measure) {
    this.value = m;
    measureListeners.forEach((f) => f(m));
  },
  on(f: (m: Measure) => void): () => void {
    measureListeners.add(f);
    return () => measureListeners.delete(f);
  },
};

const fmt = (v: number | null | undefined, m: Measure) => (v === null || v === undefined ? "–" : `${v.toFixed(MEASURE[m].digits)}${MEASURE[m].unit}`);

/** Index of the bucket under the pointer, from an element's box. */
function scrubIndex(e: PointerEvent, el: Element): number {
  const r = el.getBoundingClientRect();
  const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  return Math.round(f * (N - 1));
}

function bucketTime(i: number, start: number, end: number): Date {
  return new Date(start + ((i + 0.5) / N) * (end - start));
}

function lastIndex(values: (number | null)[]): number {
  for (let i = values.length - 1; i >= 0; i--) if (values[i] !== null) return i;
  return -1;
}

/** Line + 10% wash + optional comfort band, in a 0..100 x 0..H box stretched to the element. */
function plot(values: (number | null)[], domain: [number, number], h: number, color: string, band?: [number, number], scrub?: number) {
  const [lo, hi] = domain;
  const y = (v: number) => h - ((v - lo) / (hi - lo)) * h;
  const bandTop = band ? Math.max(0, Math.min(h, y(band[1]))) : 0;
  const bandBottom = band ? Math.max(0, Math.min(h, y(band[0]))) : 0;
  return svg`
    ${band && bandBottom > bandTop ? svg`<rect class="band" x="0" width="100" y=${bandTop} height=${bandBottom - bandTop}></rect>` : nothing}
    <path class="area" d=${areaPath(values, domain, h)} style="fill:${color}"></path>
    <path class="line" d=${linePath(values, domain, h)} style="stroke:${color}"></path>
    ${scrub !== undefined ? svg`<line class="cross" x1=${(scrub / (N - 1)) * 100} x2=${(scrub / (N - 1)) * 100} y1="0" y2=${h}></line>` : nothing}
  `;
}

/** The marker sits in HTML so the stretched SVG doesn't squash it into an oval. */
function dot(values: (number | null)[], domain: [number, number], i: number, color: string) {
  const v = values[i];
  if (v === null || v === undefined) return nothing;
  const top = 100 - ((v - domain[0]) / (domain[1] - domain[0])) * 100;
  return html`<span class="dot" style="left:${(i / (N - 1)) * 100}%;top:${top}%;background:${color}"></span>`;
}

const chartStyles = css`
  .plot {
    position: relative;
  }
  .plot svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .line {
    fill: none;
    stroke-width: 2px;
    stroke-linejoin: round;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  .area {
    opacity: 0.1;
    stroke: none;
  }
  .band {
    fill: var(--hc-text);
    opacity: 0.05;
  }
  .cross {
    stroke: var(--hc-text-2);
    stroke-width: 1px;
    vector-effect: non-scaling-stroke;
  }
  .ref {
    stroke: var(--hc-text-2);
    stroke-width: 1.5px;
    stroke-dasharray: 6 4;
    vector-effect: non-scaling-stroke;
  }
  .dot {
    position: absolute;
    width: 8px;
    height: 8px;
    margin: -4px 0 0 -4px;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--hc-ring, var(--hc-sheet));
    pointer-events: none;
  }
`;

// ============================================================ stat tile with a 24 h trend

/** Label, current value, 24 h min-max and a sparkline; drag across to read past values. */
class HcTrendTile extends LitElement {
  static properties = { hass: { attribute: false }, entity: { attribute: false }, measure: {}, label: {}, _data: { state: true }, _scrub: { state: true } };
  declare hass: Hass;
  declare entity: string | string[];
  declare measure: Measure;
  declare label?: string;
  declare _data?: { values: (number | null)[]; start: number; end: number };
  declare _scrub?: number;
  private loadedFor?: string;

  protected shouldUpdate(changed: PropertyValues) {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as Hass | undefined;
    return !old || list(this.entity).some((id) => old.states[id] !== this.hass.states[id]);
  }

  protected willUpdate() {
    this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
    const s = firstAvailable(this.hass.states, this.entity);
    const id = s?.entity_id;
    if (id && id !== this.loadedFor) {
      this.loadedFor = id;
      history(this.hass, [id], HOURS).then((res) => {
        const end = Date.now();
        const start = end - HOURS * 3_600_000;
        this._data = { values: buckets(res[id], start, end, N), start, end };
      });
    }
  }

  render() {
    const m = MEASURE[this.measure];
    const s = firstAvailable(this.hass.states, this.entity);
    const cur = s ? Number(s.state) : undefined;
    const d = this._data;
    const vals = d?.values.filter((v): v is number => v !== null) ?? [];
    const dom = d ? extent([d.values], this.measure === "humidity" ? 2 : 0.3) : undefined;
    const i = this._scrub ?? (d ? lastIndex(d.values) : -1);
    const shown = this._scrub !== undefined && d ? d.values[this._scrub] : cur;
    const sub =
      this._scrub !== undefined && d
        ? formatTime(this.hass, bucketTime(this._scrub, d.start, d.end))
        : vals.length
          ? `24 h ${fmt(Math.min(...vals), this.measure)} – ${fmt(Math.max(...vals), this.measure)}`
          : !s
            ? "Unavailable"
            : "";
    const aria = `${this.label ?? m.label} ${fmt(cur, this.measure)}${vals.length ? `, last 24 hours ${fmt(Math.min(...vals), this.measure)} to ${fmt(Math.max(...vals), this.measure)}` : ""}`;
    return html`<div class="tile-c" role="img" aria-label=${aria}>
      <div class="head">
        <span class="lbl">${this.label ?? m.label}</span>
        <span class="val">${fmt(shown ?? null, this.measure)}</span>
        <span class="sub">${sub}</span>
      </div>
      <div
        class="plot"
        @pointermove=${(e: PointerEvent) => d && (this._scrub = scrubIndex(e, e.currentTarget as Element))}
        @pointerleave=${() => (this._scrub = undefined)}
        @pointercancel=${() => (this._scrub = undefined)}
      >
        ${d && dom
          ? html`<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${plot(d.values, dom, 40, m.color, m.comfort, this._scrub)}</svg>
              ${i >= 0 ? dot(d.values, dom, i, m.color) : nothing}`
          : nothing}
      </div>
    </div>`;
  }

  static styles = [
    tokens,
    shared,
    chartStyles,
    css`
      :host {
        display: block;
        --hc-ring: var(--hc-sheet);
      }
      .tile-c {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 12px 14px 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        height: 100%;
      }
      .head {
        display: flex;
        flex-direction: column;
      }
      .lbl {
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
      }
      .val {
        font-size: 26px;
        font-weight: 600;
        letter-spacing: -0.01em;
        line-height: 1.2;
      }
      .sub {
        font-size: 12px;
        font-weight: 500;
        color: var(--hc-text-2);
        min-height: 15px;
      }
      .plot {
        height: 44px;
        touch-action: pan-y;
        cursor: crosshair;
      }
    `,
  ];
}
customElements.define("hc-trend-tile", HcTrendTile);

// ============================================================ every room, one shared scale

interface Row {
  room: RoomConfig;
  id?: string;
  values: (number | null)[];
}

/** Small multiples: one 24 h line per room on a shared scale, synced crosshair, tap a row to open it. */
class HcClimateOverview extends LitElement {
  static properties = {
    hass: { attribute: false },
    rooms: { attribute: false },
    open: { attribute: false },
    toggle: { attribute: false },
    _measure: { state: true },
    _rows: { state: true },
    _scrub: { state: true },
  };
  declare hass: Hass;
  declare rooms: RoomConfig[];
  declare open: (r: RoomConfig) => void;
  /** False hides the Temperature / Humidity switch when another one on the page drives it. */
  declare toggle: boolean;
  declare _measure: Measure;
  declare _rows?: { measure: Measure; rows: Row[]; start: number; end: number };
  declare _scrub?: number;
  private loading?: Measure;
  private downX = 0;
  private off?: () => void;

  constructor() {
    super();
    this._measure = climateMeasure.value;
    this.toggle = true;
  }

  connectedCallback() {
    super.connectedCallback();
    this._measure = climateMeasure.value;
    this.off = climateMeasure.on((m) => {
      this._scrub = undefined;
      this._measure = m;
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.off?.();
  }

  private ids(m: Measure): (string | undefined)[] {
    return this.rooms.map((r) => {
      const cfg = m === "temperature" ? r.temperature : r.humidity;
      return firstAvailable(this.hass.states, cfg)?.entity_id ?? list(cfg)[0];
    });
  }

  protected shouldUpdate(changed: PropertyValues) {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as Hass | undefined;
    return !old || this.ids(this._measure).some((id) => id && old.states[id] !== this.hass.states[id]);
  }

  protected willUpdate() {
    this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
    const m = this._measure;
    if (this._rows?.measure === m || this.loading === m) return;
    this.loading = m;
    const ids = this.ids(m);
    history(
      this.hass,
      ids.filter((x): x is string => !!x),
      HOURS,
    ).then((res) => {
      if (this._measure !== m) return;
      const end = Date.now();
      const start = end - HOURS * 3_600_000;
      const rows = this.rooms
        .map((room, i) => ({ room, id: ids[i], values: ids[i] ? buckets(res[ids[i]!], start, end, N) : [] }))
        .filter((r) => r.id);
      this._rows = { measure: m, rows, start, end };
      this.loading = undefined;
    });
  }

  private setMeasure(m: Measure) {
    haptic("selection");
    climateMeasure.set(m);
  }

  render() {
    const m = MEASURE[this._measure];
    const data = this._rows?.measure === this._measure ? this._rows : undefined;
    const dom = data ? extent(data.rows.map((r) => r.values), this._measure === "humidity" ? 2 : 0.3) : undefined;
    const when = this._scrub !== undefined && data ? formatTime(this.hass, bucketTime(this._scrub, data.start, data.end)) : "Now";
    return html`
      <div class="bar">
        ${this.toggle
          ? html`<div class="seg" role="tablist">
              ${(["temperature", "humidity"] as Measure[]).map(
                (x) => html`<button role="tab" aria-selected=${x === this._measure ? "true" : "false"} class=${x === this._measure ? "sel" : ""} @click=${() => this.setMeasure(x)}>
                  ${MEASURE[x].label}
                </button>`,
              )}
            </div>`
          : html`<span class="when">${m.label}, last 24 h</span>`}
        <span class="when">${when}</span>
      </div>
      <div class="card ${data ? "" : "loading"}">
        ${(data?.rows ?? []).map((r) => {
          const i = this._scrub ?? lastIndex(r.values);
          const s = r.id ? this.hass.states[r.id] : undefined;
          const v = this._scrub !== undefined ? r.values[this._scrub] : isAvailable(s) ? Number(s.state) : null;
          const vals = r.values.filter((x): x is number => x !== null);
          const aria = `${r.room.name}: ${fmt(v, this._measure)}${vals.length ? `, 24 hours ${fmt(Math.min(...vals), this._measure)} to ${fmt(Math.max(...vals), this._measure)}` : ""}`;
          return html`<button
            class="row"
            aria-label=${aria}
            @pointerdown=${(e: PointerEvent) => (this.downX = e.clientX)}
            @click=${(e: MouseEvent) => Math.abs(e.clientX - this.downX) < 10 && this.open(r.room)}
          >
            <span class="name">${r.room.name}</span>
            <span
              class="plot"
              @pointermove=${(e: PointerEvent) => (this._scrub = scrubIndex(e, e.currentTarget as Element))}
              @pointerleave=${() => (this._scrub = undefined)}
              @pointercancel=${() => (this._scrub = undefined)}
            >
              ${dom
                ? html`<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">${plot(r.values, dom, 30, m.color, m.comfort, this._scrub)}</svg>
                    ${i >= 0 ? dot(r.values, dom, i, m.color) : nothing}`
                : nothing}
            </span>
            <span class="v ${v === null ? "muted" : ""}">${fmt(v, this._measure)}</span>
          </button>`;
        })}
        <div class="axis" aria-hidden="true">
          <span></span>
          <span class="ticks"><span>24 h ago</span><span>12 h</span><span>Now</span></span>
          <span></span>
        </div>
      </div>
      <div class="legend"><span class="key"></span>Comfort ${m.comfort[0]}–${m.comfort[1]}${m.unit} · drag across to look back</div>
    `;
  }

  static styles = [
    tokens,
    shared,
    chartStyles,
    css`
      :host {
        display: block;
        --hc-ring: var(--hc-sheet);
      }
      .bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 8px 0 10px;
      }
      .when {
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
        font-variant-numeric: tabular-nums;
      }
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 6px 12px 8px;
        min-height: 120px;
        transition: opacity 0.2s;
      }
      .card.loading {
        opacity: 0.5;
      }
      .row,
      .axis {
        display: grid;
        grid-template-columns: minmax(70px, 26%) 1fr 52px;
        align-items: center;
        gap: 10px;
        width: 100%;
        text-align: left;
      }
      .row {
        height: 40px;
      }
      .row + .row {
        box-shadow: inset 0 0.5px 0 var(--hc-sep);
      }
      .row .name {
        font-size: 14px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .row .plot {
        height: 24px;
        touch-action: pan-y;
        cursor: crosshair;
      }
      .v {
        text-align: right;
        font-size: 14px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .ticks {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 500;
        color: var(--hc-text-2);
        padding-top: 4px;
      }
      .legend {
        display: flex;
        align-items: center;
        gap: 6px;
        margin: 8px 2px 0;
        font-size: 12px;
        color: var(--hc-text-2);
      }
      .key {
        width: 14px;
        height: 10px;
        border-radius: 2px;
        background: var(--hc-text);
        opacity: 0.12;
      }
    `,
  ];
}
customElements.define("hc-climate-overview", HcClimateOverview);

// ============================================================ AC history strip

const MODE_COLOR: Record<string, string> = {
  cool: "var(--hc-blue)",
  heat: "var(--hc-orange)",
  heat_cool: "var(--hc-green)",
  auto: "var(--hc-green)",
  dry: "var(--hc-teal)",
  fan_only: "var(--hc-teal)",
};

/** Room temperature over 24 h, a dashed target line, and when the AC ran (by mode). */
class HcAcHistory extends LitElement {
  static properties = { hass: { attribute: false }, climate: {}, sensor: { attribute: false }, target: { attribute: false }, _d: { state: true }, _scrub: { state: true } };
  declare hass: Hass;
  declare climate: string;
  declare sensor?: string | string[];
  declare target?: number;
  declare _d?: { temps: (number | null)[]; runs: { mode: string; span: [number, number] }[]; start: number; end: number };
  declare _scrub?: number;
  private loaded = false;

  protected willUpdate() {
    this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
    if (this.loaded || !this.hass) return;
    this.loaded = true;
    const sensor = firstAvailable(this.hass.states, this.sensor)?.entity_id;
    history(this.hass, [this.climate, ...(sensor ? [sensor] : [])], HOURS).then((res) => {
      const end = Date.now();
      const start = end - HOURS * 3_600_000;
      const states: Sample[] = res[this.climate] ?? [];
      const modes = [...new Set(states.map((x) => x.s))].filter((x) => MODE_COLOR[x]);
      this._d = {
        temps: sensor ? buckets(res[sensor], start, end, N) : [],
        runs: modes.flatMap((mode) => spans(states, start, end, (s) => s === mode).map((span) => ({ mode, span }))),
        start,
        end,
      };
    });
  }

  render() {
    const d = this._d;
    if (!d || (!d.temps.some((v) => v !== null) && !d.runs.length)) return nothing;
    const dom = extent([d.temps, this.target !== undefined ? [this.target] : []], 0.4) ?? [18, 26];
    const H = 40;
    const ty = this.target !== undefined ? H - ((this.target - dom[0]) / (dom[1] - dom[0])) * H : undefined;
    const x = (t: number) => ((t - d.start) / (d.end - d.start)) * 100;
    const i = this._scrub ?? lastIndex(d.temps);
    const ran = d.runs.reduce((a, r) => a + (r.span[1] - r.span[0]), 0);
    const ranText = ran ? `AC ran ${ran >= 3_600_000 ? `${(ran / 3_600_000).toFixed(1)} h` : `${Math.round(ran / 60_000)} min`}` : "AC off all day";
    const scrubText = this._scrub !== undefined ? `${formatTime(this.hass, bucketTime(this._scrub, d.start, d.end))} · ${fmt(d.temps[this._scrub], "temperature")}` : `Room, 24 h · ${ranText}`;
    return html`<div class="wrap" role="img" aria-label="Room temperature over 24 hours. ${ranText}.">
      <div class="cap"><span>${scrubText}</span>${this.target !== undefined ? html`<span class="tgt"><span class="dash"></span>Target ${this.target}°</span>` : nothing}</div>
      <div
        class="plot"
        @pointermove=${(e: PointerEvent) => (this._scrub = scrubIndex(e, e.currentTarget as Element))}
        @pointerleave=${() => (this._scrub = undefined)}
        @pointercancel=${() => (this._scrub = undefined)}
      >
        <svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">
          ${plot(d.temps, dom, H, MEASURE.temperature.color, undefined, this._scrub)}
          ${ty !== undefined ? svg`<line class="ref" x1="0" x2="100" y1=${ty} y2=${ty}></line>` : nothing}
        </svg>
        ${i >= 0 ? dot(d.temps, dom, i, MEASURE.temperature.color) : nothing}
      </div>
      ${d.runs.length
        ? html`<div class="runs" aria-hidden="true">
            ${d.runs.map((r) => html`<span style="left:${x(r.span[0])}%;width:${Math.max(0.6, x(r.span[1]) - x(r.span[0]))}%;background:${MODE_COLOR[r.mode]}"></span>`)}
          </div>`
        : nothing}
    </div>`;
  }

  static styles = [
    tokens,
    shared,
    chartStyles,
    css`
      :host {
        display: block;
        --hc-ring: var(--hc-sheet);
      }
      .cap {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 500;
        color: var(--hc-text-2);
        margin-bottom: 6px;
      }
      .tgt {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .dash {
        width: 14px;
        border-top: 1.5px dashed var(--hc-text-2);
      }
      .plot {
        height: 44px;
        touch-action: pan-y;
        cursor: crosshair;
      }
      .runs {
        position: relative;
        height: 6px;
        margin-top: 6px;
        border-radius: 3px;
        background: var(--hc-fill);
        overflow: hidden;
      }
      .runs span {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: 3px;
      }
    `,
  ];
}
customElements.define("hc-ac-history", HcAcHistory);
