import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";
import { HcCard } from "./base.ts";
import { MEASURE, climateMeasure, type Measure } from "./charts.ts";
import { formatTime, haptic, type Hass } from "./ha.ts";
import { buckets, history } from "./history.ts";
import { firstAvailable, list, roomStatus, type RoomConfig } from "./model.ts";
import {
  SCALE,
  boundaries,
  classColor,
  classify,
  floorBox,
  isCompact,
  bbox,
  labelPoint,
  planWatched,
  polygon,
  treads,
  doorGap,
  doorPaths,
  rectPoints,
  walkPoints,
  windowRect,
  type PlanConfig,
  type PlanFloor,
  type PlanRoom,
} from "./plan.ts";
import { sheets } from "./sheet.ts";
import { shared, tokens } from "./styles.ts";
import { roomSheet } from "./views.ts";

const HOURS = 24;
const N = 96; // 15-minute steps, the same buckets as the charts
const NOW = N; // slider position for the live state

const MODE_ICON: Record<string, [string, string]> = {
  cool: ["mdi:snowflake", "var(--hc-blue)"],
  heat: ["mdi:fire", "var(--hc-orange)"],
  dry: ["mdi:water-percent", "var(--hc-teal)"],
  fan_only: ["mdi:fan", "var(--hc-teal)"],
  heat_cool: ["mdi:thermostat-auto", "var(--hc-teal)"],
  auto: ["mdi:thermostat-auto", "var(--hc-teal)"],
};

const fmt = (v: number | null | undefined, m: Measure) => (v === null || v === undefined ? "" : `${v.toFixed(MEASURE[m].digits)}${MEASURE[m].unit}`);

/**
 * The home's floors redrawn, each room filled by how far its temperature or humidity
 * sits from the comfort band (two hues + neutral). Lights, running AC and open windows
 * sit on top. A slider replays the last 24 h; tap a room to open it.
 */
class HcFloorplan extends LitElement {
  static properties = {
    hass: { attribute: false },
    plan: { attribute: false },
    rooms: { attribute: false },
    open: { attribute: false },
    _measure: { state: true },
    _data: { state: true },
    _at: { state: true },
    _ppu: { state: true },
  };
  declare hass: Hass;
  declare plan: PlanConfig;
  declare rooms: RoomConfig[];
  declare open: (r: RoomConfig) => void;
  declare _measure: Measure;
  declare _data?: { measure: Measure; series: Record<string, (number | null)[]>; start: number; end: number };
  declare _at: number;
  /** Screen pixels per plan unit, measured, so labels only show what fits. */
  declare _ppu?: number;
  private ro?: ResizeObserver;
  private loading?: Measure;
  private off?: () => void;

  constructor() {
    super();
    this._measure = climateMeasure.value;
    this._at = NOW;
  }

  connectedCallback() {
    super.connectedCallback();
    this._measure = climateMeasure.value;
    this.off = climateMeasure.on((m) => (this._measure = m));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.off?.();
    this.ro?.disconnect();
    this.ro = undefined;
  }

  protected updated() {
    const el = this.renderRoot.querySelector(".floors");
    if (!el || this.ro) return;
    this.ro = new ResizeObserver(() => {
      const wall = this.plan.wall ?? 24;
      const units = this.plan.floors.reduce((a, f) => a + floorBox(f, wall).w, 0);
      const px = el.clientWidth - 14 * (this.plan.floors.length - 1);
      const ppu = px / units;
      if (!this._ppu || Math.abs(ppu - this._ppu) > 0.005) this._ppu = ppu;
    });
    this.ro.observe(el);
  }

  private byArea(): Map<string, RoomConfig> {
    return new Map(this.rooms.map((r) => [r.area, r]));
  }

  private sensor(r: RoomConfig | undefined, m: Measure): string | undefined {
    if (!r) return undefined;
    const cfg = m === "temperature" ? r.temperature : r.humidity;
    return firstAvailable(this.hass.states, cfg)?.entity_id ?? list(cfg)[0];
  }

  protected shouldUpdate(changed: PropertyValues) {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as Hass | undefined;
    if (!old || old.themes?.darkMode !== this.hass.themes?.darkMode) return true;
    return planWatched(this.plan, this.rooms).some((id) => old.states[id] !== this.hass.states[id]);
  }

  protected willUpdate() {
    this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
    const m = this._measure;
    if (this._at === NOW || this.loading === m) return;
    if (this._data?.measure === m && Date.now() - this._data.end < 5 * 60_000) return;
    this.load(m);
  }

  /** History is only fetched once someone moves the slider. */
  private load(m: Measure) {
    this.loading = m;
    const rooms = this.byArea();
    const ids = [...new Set(this.plan.floors.flatMap((f) => f.rooms.map((p) => this.sensor(rooms.get(p.climate ?? p.area), m))).filter((x): x is string => !!x))];
    history(this.hass, ids, HOURS).then((res) => {
      this.loading = undefined;
      if (this._measure !== m) return;
      const end = Date.now();
      const start = end - HOURS * 3_600_000;
      this._data = { measure: m, series: Object.fromEntries(ids.map((id) => [id, buckets(res[id], start, end, N)])), start, end };
    });
  }

  private value(r: RoomConfig | undefined): number | null {
    const id = this.sensor(r, this._measure);
    if (!id) return null;
    if (this._at === NOW) {
      const s = firstAvailable(this.hass.states, id);
      return s ? Number(s.state) : null;
    }
    const d = this._data;
    return d?.measure === this._measure ? (d.series[id]?.[this._at] ?? null) : null;
  }

  private setMeasure(m: Measure) {
    haptic("selection");
    climateMeasure.set(m);
  }

  private when(): string {
    if (this._at === NOW) return "Now";
    const d = this._data;
    if (!d) return "…";
    return formatTime(this.hass, new Date(d.start + ((this._at + 0.5) / N) * (d.end - d.start)));
  }

  private floor(f: PlanFloor, i: number, rooms: Map<string, RoomConfig>) {
    const wall = this.plan.wall ?? 24;
    const b = floorBox(f, wall);
    const live = this._at === NOW;
    const on = (id?: string) => live && !!id && this.hass.states[id]?.state === "on";
    const cells = f.rooms.map((p) => {
      const r = rooms.get(p.area);
      const v = this.value(rooms.get(p.climate ?? p.area));
      const fill = v !== null ? classColor(classify(v, this._measure), this._measure) : `url(#nodata-${i})`;
      return { p, r, v, fill };
    });
    const gaps = (f.doors ?? []).map((d) => doorGap(d, wall));
    const outline = f.outline;
    return html`<figure class="floor" style="flex:${b.w} 1 0">
      <figcaption>
        <span class="fname">${f.name ?? ""}</span>
        <span class="scale-l">1 m</span>
        <i class="ruler" style="width:${(100 / b.w) * 100}%" title="Scale: 1 metre"></i>
      </figcaption>
      <div class="box" style="aspect-ratio:${b.w} / ${b.h}">
        <svg viewBox="${b.x} ${b.y} ${b.w} ${b.h}" aria-hidden="true">
          <defs>
            <pattern id="wood-${i}" width="120" height="30" patternUnits="userSpaceOnUse">
              <path class="grain" d="M0,0H120M0,15H120M0,0V15M60,15V30"></path>
            </pattern>
            <pattern id="tile-${i}" width="40" height="40" patternUnits="userSpaceOnUse">
              <path class="grain" d="M0,0H40M0,0V40"></path>
            </pattern>
            <pattern id="deck-${i}" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" class="deck-bg"></rect>
              <path class="grain" d="M0,0H12"></path>
            </pattern>
            <pattern id="nodata-${i}" width="22" height="22" patternUnits="userSpaceOnUse">
              <rect width="22" height="22" class="nodata-bg"></rect>
              <circle cx="11" cy="11" r="2.2" class="nodata-dot"></circle>
            </pattern>
            ${outline
              ? svg`<mask id="walls-${i}" maskUnits="userSpaceOnUse" x=${b.x} y=${b.y} width=${b.w} height=${b.h}>
                  <rect x=${b.x} y=${b.y} width=${b.w} height=${b.h} fill="white"></rect>
                  ${[...f.rooms.map((p) => p.points), ...(f.outdoor ?? []).map((o) => o.points), ...gaps, ...(f.passages ?? []).map(rectPoints)].map(
                    (pts) => svg`<polygon points=${polygon(pts)} fill="black"></polygon>`,
                  )}
                </mask>`
              : nothing}
            <marker id="arrow-${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1,1L9,5L1,9" class="arrowhead"></path>
            </marker>
          </defs>
          ${outline
            ? svg`<polygon class="base" points=${polygon(outline)}></polygon>`
            : svg`<g class="walls-stroke">${f.rooms.map((p) => svg`<polygon points=${polygon(p.points)} style="stroke-width:${wall * 2}px"></polygon>`)}</g>`}
          ${(f.outdoor ?? []).map((o) => svg`<polygon class="outdoor" points=${polygon(o.points)} style="fill:url(#deck-${i})"></polygon>`)}
          ${cells.map(
            (c) => svg`<polygon
              class="room"
              points=${polygon(c.p.points)}
              style="fill:${c.fill}"
              @click=${() => c.r && (haptic("selection"), this.open(c.r))}
            ></polygon>`,
          )}
          ${f.rooms
            .filter((p) => p.material !== "none")
            .map((p) => svg`<polygon class="material" points=${polygon(p.points)} style="fill:url(#${p.material ?? "wood"}-${i})"></polygon>`)}
          ${(f.stairs ?? []).map((st) => {
            const [x0, y0, x1, y1] = st.rect;
            const walk = walkPoints(st);
            return svg`<g class="stairs ${st.above ? "above" : ""}">
              <rect x=${x0} y=${y0} width=${x1 - x0} height=${y1 - y0}></rect>
              ${treads(st).map(([a, b2, c, d]) => svg`<line x1=${a} y1=${b2} x2=${c} y2=${d}></line>`)}
              ${(st.arrow ?? !st.above) ? svg`<polyline class="walk" points=${polygon(walk)} marker-end="url(#arrow-${i})"></polyline>` : nothing}
            </g>`;
          })}
          ${outline ? svg`<polygon class="wall" points=${polygon(outline)} mask="url(#walls-${i})"></polygon>` : nothing}
          ${(f.windows ?? []).map((w) => {
            const [x1, y1, x2, y2] = w.line;
            return svg`<g class="window ${on(w.entity) ? "open" : ""}">
              <polygon points=${polygon(windowRect(w, wall))}></polygon>
              <line x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>
            </g>`;
          })}
          ${(f.doors ?? []).map((d, k) => {
            const { leaf, arc } = doorPaths(d);
            return svg`<g class="door ${on(d.entity) ? "open" : ""}">
              <polygon class="sill" points=${polygon(gaps[k])}></polygon>
              <path class="arc" d=${arc}></path>
              <path class="leaf" d=${leaf}></path>
            </g>`;
          })}
        </svg>
        ${cells.map((c) => this.label(c.p, c.r, c.v, b, c.v !== null ? c.fill : "var(--plan-empty)"))}
      </div>
    </figure>`;
  }

  private label(p: PlanRoom, r: RoomConfig | undefined, v: number | null, b: { x: number; y: number; w: number; h: number }, fill: string) {
    if (!r) return nothing;
    const [x, y] = labelPoint(p);
    const live = this._at === NOW;
    const st = live ? roomStatus(this.hass.states, r) : undefined;
    const icons: [string, string, string][] = [];
    if (st?.lightsOn.length) icons.push(["mdi:lightbulb-on", "var(--hc-yellow)", "Lights on"]);
    for (const id of st?.climate ?? []) {
      const mode = this.hass.states[id]?.state ?? "";
      const [icon, color] = MODE_ICON[mode] ?? ["mdi:air-conditioner", "var(--hc-teal)"];
      icons.push([icon, color, `AC ${mode.replace("_", " ")}`]);
    }
    if (st?.open.length) icons.push(["mdi:window-open-variant", "var(--hc-orange)", `${st.open.length} open`]);
    const value = fmt(v, this._measure);
    // Fit to the room as drawn: estimated text widths at the label font sizes.
    const box = bbox(p.points);
    const ppu = this._ppu ?? 1;
    const w = box.w * ppu - 8;
    const h = box.h * ppu;
    const small = value.length * 8.6 > w;
    const valueW = value.length * (small ? 6.9 : 8.6);
    while (icons.length && valueW + icons.length * 16 > w) icons.pop();
    const name = r.name ?? "";
    const showName = !isCompact(p) && name.length * 6.4 + 4 <= w && h >= (value ? 46 : 22);
    if (!value && !icons.length && !showName) return nothing;
    return html`<div class="label ${small ? "compact" : ""}" style="left:${((x - b.x) / b.w) * 100}%;top:${((y - b.y) / b.h) * 100}%;--halo:${fill}">
      ${showName ? html`<span class="name">${name}</span>` : nothing}
      <span class="line">
        ${value ? html`<span class="value">${value}</span>` : nothing}
        ${icons.map(([icon, color, t]) => html`<ha-icon .icon=${icon} style="color:${color}" title=${t}></ha-icon>`)}
      </span>
    </div>`;
  }

  private legend() {
    const m = this._measure;
    const s = SCALE[m];
    const ticks = boundaries(m);
    const unit = MEASURE[m].unit;
    const show = (v: number) => `${Number.isInteger(v) ? v : v.toFixed(1)}${unit}`;
    return html`<div class="legend" aria-hidden="true">
      <div class="scale">
        ${[-3, -2, -1, 0, 1, 2, 3].map((c) => html`<span class="cell ${c === 0 ? "mid" : ""}" style="background:${classColor(c, m)}"></span>`)}
      </div>
      <div class="ticks">
        ${ticks.map((t, k) => html`<span style="left:${((k + 1) / 7) * 100}%">${show(t)}</span>`)}
      </div>
      <div class="ends"><span>${s.low}</span><span>Comfort ${s.comfort[0]}–${s.comfort[1]}${unit}</span><span>${s.high}</span></div>
      <div class="keys">
        <span><i class="sw nodata"></i>No sensor</span>
        <span><i class="sw outdoor"></i>Outdoor</span>
        <span><i class="sw open"></i>Open</span>
      </div>
    </div>`;
  }

  private aria(rooms: Map<string, RoomConfig>): string {
    const parts = this.plan.floors.flatMap((f) =>
      f.rooms
        .map((p) => {
          const r = rooms.get(p.area);
          const v = fmt(this.value(rooms.get(p.climate ?? p.area)), this._measure);
          return r && v ? `${r.name} ${v}` : "";
        })
        .filter(Boolean),
    );
    return `${MEASURE[this._measure].label} by room, ${this.when()}: ${parts.join(", ")}`;
  }

  render() {
    if (!this.plan?.floors?.length || !this.hass) return nothing;
    const rooms = this.byArea();
    const order = this.plan.floors.flatMap((f) => f.rooms.map((p) => rooms.get(p.area)).filter((r): r is RoomConfig => !!r));
    return html`
      <div class="bar">
        <div class="seg" role="tablist">
          ${(["temperature", "humidity"] as Measure[]).map(
            (x) => html`<button role="tab" aria-selected=${x === this._measure ? "true" : "false"} class=${x === this._measure ? "sel" : ""} @click=${() => this.setMeasure(x)}>
              ${MEASURE[x].label}
            </button>`,
          )}
        </div>
        <span class="when">${this.when()}</span>
      </div>
      <div class="floors" role="img" aria-label=${this.aria(rooms)}>${this.plan.floors.map((f, i) => this.floor(f, i, rooms))}</div>
      <div class="time">
        <input
          type="range"
          min="0"
          max=${NOW}
          .value=${String(this._at)}
          aria-label="Time"
          aria-valuetext=${this.when()}
          @input=${(e: Event) => (this._at = Number((e.target as HTMLInputElement).value))}
        />
        <div class="axis"><span>24 h ago</span><span>12 h</span><span>Now</span></div>
      </div>
      ${this.legend()}
      <div class="sr">
        ${order.map((r) => html`<button @click=${() => this.open(r)}>${r.name}</button>`)}
      </div>
    `;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        position: relative;
        max-width: var(--plan-max-width, none);
        margin: 0 auto;
        --plan-mid: #ffffff;
        --plan-cool-1: #c4dcfb;
        --plan-cool-2: #94c0f6;
        --plan-cool-3: #64a2ee;
        --plan-warm-1: #fdd6a6;
        --plan-warm-2: #fbb86a;
        --plan-warm-3: #f39a3a;
        --plan-wall: #2c2c2e;
        --plan-line: rgba(60, 60, 67, 0.55);
        --plan-grain: rgba(60, 60, 67, 0.09);
        --plan-glass: #e8f1fb;
        --plan-sill: #e5e5ea;
        --plan-deck: #efebe4;
        --plan-empty: #f2f2f7;
      }
      :host([dark]) {
        --plan-mid: #2c2c2e;
        --plan-cool-1: #26466e;
        --plan-cool-2: #22579a;
        --plan-cool-3: #2068c4;
        --plan-warm-1: #5a4024;
        --plan-warm-2: #7c521c;
        --plan-warm-3: #9e6414;
        --plan-wall: #d1d1d6;
        --plan-line: rgba(235, 235, 245, 0.55);
        --plan-grain: rgba(235, 235, 245, 0.07);
        --plan-glass: #3a4a5c;
        --plan-sill: #48484a;
        --plan-deck: #34322e;
        --plan-empty: #1c1c1e;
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
      .floors {
        display: flex;
        gap: 14px;
        align-items: flex-start;
      }
      .floor {
        margin: 0;
        min-width: 0;
      }
      figcaption {
        display: flex;
        align-items: center;
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
        margin-bottom: 8px;
      }
      .fname {
        flex: 1;
      }
      .scale-l {
        font-size: 10px;
        font-weight: 500;
        margin-right: 5px;
      }
      .ruler {
        flex: none;
        height: 5px;
        margin-bottom: 4px;
        border: 1.5px solid var(--hc-text-3);
        border-top: 0;
      }
      .box {
        position: relative;
        width: 100%;
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .walls-stroke polygon {
        fill: var(--plan-wall);
        stroke: var(--plan-wall);
        stroke-linejoin: miter;
      }
      .base {
        fill: var(--plan-mid);
        filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.16));
      }
      .wall {
        fill: var(--plan-wall);
        filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.28));
        pointer-events: none;
      }
      .room {
        cursor: pointer;
        stroke: transparent;
        stroke-width: 2px;
        vector-effect: non-scaling-stroke;
        transition: fill 0.3s;
      }
      .room:hover {
        stroke: var(--hc-text);
      }
      .material {
        pointer-events: none;
      }
      .grain {
        fill: none;
        stroke: var(--plan-grain);
        stroke-width: 1.4;
      }
      .outdoor {
        stroke: var(--plan-wall);
        stroke-width: 1.5px;
        vector-effect: non-scaling-stroke;
      }
      .deck-bg {
        fill: var(--plan-deck);
      }
      .nodata-bg {
        fill: var(--plan-empty);
      }
      .nodata-dot {
        fill: var(--hc-text-3);
      }
      .stairs {
        pointer-events: none;
      }
      .stairs rect,
      .stairs line {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 1px;
        vector-effect: non-scaling-stroke;
      }
      .stairs.above rect,
      .stairs.above line {
        stroke-dasharray: 4 3;
        opacity: 0.7;
      }
      .stairs .walk {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 1.25px;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }
      .arrowhead {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 1.5;
      }
      .window {
        pointer-events: none;
      }
      .window polygon {
        fill: var(--plan-glass);
        stroke: var(--plan-wall);
        stroke-width: 1px;
        vector-effect: non-scaling-stroke;
      }
      .window line {
        stroke: var(--plan-wall);
        stroke-width: 1px;
        vector-effect: non-scaling-stroke;
      }
      .window.open polygon {
        fill: var(--hc-orange);
      }
      .door {
        pointer-events: none;
      }
      .door .sill {
        fill: var(--plan-sill);
      }
      .door .leaf {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 1.5px;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
      }
      .door .arc {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 0.75px;
        opacity: 0.7;
        vector-effect: non-scaling-stroke;
      }
      .door.open .sill {
        fill: var(--hc-orange);
      }
      .door.open .leaf,
      .door.open .arc {
        stroke: var(--hc-orange);
        opacity: 1;
      }
      .label {
        position: absolute;
        transform: translate(-50%, -50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        pointer-events: none;
        line-height: 1.15;
        white-space: nowrap;
        /* Keeps text readable over stair treads and door swings. */
        text-shadow:
          0 0 2px var(--halo),
          0 0 4px var(--halo),
          0 0 6px var(--halo);
      }
      .name {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hc-text-2);
        margin-bottom: 1px;
      }
      :host([dark]) .name {
        color: rgba(235, 235, 245, 0.75);
      }
      .value {
        font-size: 15px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.01em;
      }
      .compact .value {
        font-size: 12px;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 14px;
      }
      .time {
        margin: 12px 0 4px;
      }
      input[type="range"] {
        width: 100%;
        margin: 0;
        accent-color: var(--hc-text);
        height: 24px;
        cursor: pointer;
      }
      .axis {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--hc-text-2);
      }
      .legend {
        margin-top: 12px;
        font-size: 11px;
        color: var(--hc-text-2);
      }
      .scale {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 2px;
        height: 10px;
      }
      .cell {
        border-radius: 2px;
      }
      .cell.mid {
        box-shadow: inset 0 0 0 1px var(--hc-fill-2);
      }
      .ticks {
        position: relative;
        height: 15px;
        font-variant-numeric: tabular-nums;
      }
      .ticks span {
        position: absolute;
        top: 2px;
        transform: translateX(-50%);
      }
      .ends,
      .keys {
        display: flex;
        justify-content: space-between;
        gap: 12px;
      }
      .keys {
        justify-content: flex-start;
        margin-top: 8px;
      }
      .keys span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .sw {
        display: inline-block;
        width: 12px;
        height: 12px;
        border-radius: 3px;
        box-shadow: inset 0 0 0 1px var(--hc-fill-2);
      }
      .sw.nodata {
        background: radial-gradient(circle, var(--hc-text-3) 1.5px, var(--plan-empty) 1.6px) 0 0 / 6px 6px;
      }
      .sw.outdoor {
        background: repeating-linear-gradient(0deg, var(--plan-grain) 0 1px, var(--plan-deck) 1px 4px);
      }
      .sw.open {
        background: var(--hc-orange);
        box-shadow: none;
        height: 4px;
        border-radius: 2px;
      }
      /* Keyboard and screen reader route to each room. */
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
      .sr:focus-within {
        position: static;
        width: auto;
        height: auto;
        clip-path: none;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }
      .sr button {
        padding: 4px 10px;
        border-radius: 8px;
        background: var(--hc-fill);
        font-size: 13px;
      }
    `,
  ];
}
customElements.define("hc-floorplan", HcFloorplan);

// ============================================================ dashboard card

/** The floor plan as an overview card; `home_cards.plan` holds the geometry. */
class HomeFloorplan extends HcCard {
  protected watched() {
    return planWatched(this.home.plan, this.rooms());
  }

  render() {
    if (!this.hass) return nothing;
    if (!this.home.plan?.floors?.length) return html`<div class="empty">Add <code>plan:</code> to <code>home_cards</code> to draw the floor plan.</div>`;
    const maxH = this._config?.max_height ?? 520;
    const wall = this.home.plan.wall ?? 24;
    const boxes = this.home.plan.floors.map((f) => floorBox(f, wall));
    // Equal scale on every floor: cap the total width so the tallest floor stays under max_height.
    const ratio = boxes.reduce((a, b) => a + b.w, 0) / Math.max(...boxes.map((b) => b.h));
    return html`<div class="card" style="--plan-max-width:${Math.round(maxH * ratio)}px">
      <hc-floorplan .hass=${this.hass} .plan=${this.home.plan} .rooms=${this.rooms()} .open=${(r: RoomConfig) => sheets.open(roomSheet(r))}></hc-floorplan>
    </div>`;
  }

  static styles = [
    tokens,
    shared,
    css`
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 8px 16px 14px;
      }
      .empty {
        padding: 16px;
        color: var(--hc-text-2);
      }
    `,
  ];
}
customElements.define("home-floorplan", HomeFloorplan);
