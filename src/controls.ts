import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { attachGesture } from "./gesture.ts";
import { entityPicture, formatState, haptic, isAvailable, moreInfo, type Hass, type HassEntity } from "./ha.ts";
import { shortName } from "./model.ts";
import { shared, tokens } from "./styles.ts";

/** Base for controls bound to one entity: re-renders only when that entity changes. */
abstract class EntityControl extends LitElement {
  static properties = { hass: { attribute: false }, entity: {}, label: {}, _pending: { state: true } };
  declare hass: Hass;
  declare entity: string;
  declare label?: string;
  declare _pending?: Record<string, any> & { until: number };

  protected get stateObj(): HassEntity | undefined {
    return this.hass?.states[this.entity];
  }

  protected get displayName(): string {
    return this.label ?? shortName(this.stateObj?.attributes.friendly_name ?? this.entity);
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as Hass | undefined;
    return !old || old.states[this.entity] !== this.hass.states[this.entity] || old.themes?.darkMode !== this.hass.themes?.darkMode;
  }

  protected willUpdate() {
    this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
    if (this._pending && Date.now() > this._pending.until) this._pending = undefined;
  }

  /** Keeps an optimistic value until HA reports it, or 4 s pass. */
  protected optimistic(values: Record<string, any>) {
    this._pending = { ...values, until: Date.now() + 4000 };
    setTimeout(() => this.requestUpdate(), 4100);
  }
}

// ---------------------------------------------------------------- light

class HcLight extends EntityControl {
  private detach?: () => void;
  private startPct = 0;
  declare _drag?: number;
  static properties = { ...EntityControl.properties, _drag: { state: true } };

  private get supportsBrightness(): boolean {
    const modes: string[] = this.stateObj?.attributes.supported_color_modes ?? [];
    return modes.some((m) => m !== "onoff");
  }

  private get on(): boolean {
    if (this._drag !== undefined) return this._drag > 0;
    if (this._pending && "on" in this._pending) return this._pending.on;
    return this.stateObj?.state === "on";
  }

  private get pct(): number {
    if (this._drag !== undefined) return this._drag;
    if (this._pending && "pct" in this._pending) return this._pending.pct;
    if (!this.on) return 0;
    const b = this.stateObj?.attributes.brightness;
    // Optimistically on but HA still reports off: brightness unknown until it answers.
    return this.stateObj?.state === "on" && typeof b === "number" ? Math.max(1, Math.round((b / 255) * 100)) : 100;
  }

  private get icon(): string {
    const custom = this.stateObj?.attributes.icon as string | undefined;
    if (custom) return custom;
    return this.on ? "mdi:lightbulb" : "mdi:lightbulb-outline";
  }

  protected willUpdate() {
    super.willUpdate();
    // HA caught up with what we asked for.
    const s = this.stateObj;
    const p = this._pending;
    if (!p || !s || !("on" in p) || (s.state === "on") !== p.on) return;
    const b = s.attributes.brightness;
    const pct = typeof b === "number" ? Math.round((b / 255) * 100) : undefined;
    if (!("pct" in p) || pct === undefined || Math.abs(pct - p.pct) <= 2) this._pending = undefined;
  }

  firstUpdated() {
    const tile = this.renderRoot.querySelector<HTMLElement>(".tile")!;
    this.detach = attachGesture(tile, {
      tap: () => this.toggle(),
      hold: () => {
        haptic("selection");
        moreInfo(this.entity);
      },
      dragStart: () => {
        if (!this.supportsBrightness || !isAvailable(this.stateObj)) return false;
        this.startPct = this.pct;
        return true;
      },
      drag: (dx, w) => {
        this._drag = Math.round(Math.max(0, Math.min(100, this.startPct + (dx / w) * 100)));
      },
      dragEnd: () => {
        const pct = this._drag ?? 0;
        this._drag = undefined;
        haptic("selection");
        if (pct <= 0) {
          this.optimistic({ on: false });
          this.hass.callService("light", "turn_off", { entity_id: this.entity });
        } else {
          this.optimistic({ on: true, pct });
          this.hass.callService("light", "turn_on", { entity_id: this.entity, brightness_pct: pct });
        }
      },
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.detach?.();
    this.detach = undefined;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated && !this.detach) this.firstUpdated();
  }

  private toggle() {
    if (!isAvailable(this.stateObj)) return moreInfo(this.entity);
    haptic("light");
    const next = !this.on;
    this.optimistic({ on: next });
    this.hass.callService("light", next ? "turn_on" : "turn_off", { entity_id: this.entity });
  }

  private iconColor(): string {
    const rgb = this.stateObj?.attributes.rgb_color as number[] | undefined;
    if (this.on && rgb && this.stateObj?.attributes.color_mode !== "color_temp") return `rgb(${rgb.join(",")})`;
    return "var(--hc-yellow)";
  }

  render() {
    const s = this.stateObj;
    const avail = isAvailable(s);
    const on = avail && this.on;
    const pct = this.pct;
    const sub = !avail ? "Unavailable" : !on ? "Off" : this.supportsBrightness ? `${pct}%` : "On";
    return html`
      <div
        class="tile ${on ? "on" : ""} ${avail ? "" : "unavailable"} ${this._drag !== undefined ? "dragging" : ""}"
        role="button"
        tabindex="0"
        aria-pressed=${on ? "true" : "false"}
        aria-label="${this.displayName}, ${sub}"
        style="--c:${this.iconColor()}"
      >
        ${on && this.supportsBrightness ? html`<div class="level" style="width:${pct}%"></div>` : nothing}
        <div class="badge-icon">
          <ha-icon .icon=${this.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub">${sub}</div>
        </div>
      </div>
    `;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
      }
      .tile {
        touch-action: pan-y;
        cursor: pointer;
      }
      .tile.on .badge-icon {
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
      }
      .level {
        position: absolute;
        inset: 0 auto 0 0;
        background: color-mix(in srgb, var(--hc-yellow) 16%, transparent);
        transition: width 0.25s;
        pointer-events: none;
      }
      .dragging .level {
        transition: none;
      }
      .dragging {
        transform: scale(1.02);
      }
      .badge-icon,
      .text {
        position: relative;
      }
    `,
  ];
}
customElements.define("hc-light", HcLight);

// ---------------------------------------------------------------- generic entity (opening, sensor, switch)

const ON_COLORS: Record<string, string> = {
  door: "var(--hc-orange)",
  window: "var(--hc-orange)",
  opening: "var(--hc-orange)",
  garage_door: "var(--hc-orange)",
  moisture: "var(--hc-red)",
  smoke: "var(--hc-red)",
  motion: "var(--hc-blue)",
  occupancy: "var(--hc-blue)",
  presence: "var(--hc-blue)",
  power: "var(--hc-green)",
  running: "var(--hc-green)",
};

class HcEntity extends EntityControl {
  private detach?: () => void;

  firstUpdated() {
    const tile = this.renderRoot.querySelector<HTMLElement>(".tile")!;
    this.detach = attachGesture(tile, {
      tap: () => this.tap(),
      hold: () => moreInfo(this.entity),
    });
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated && !this.detach) this.firstUpdated();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.detach?.();
    this.detach = undefined;
  }

  private get domain() {
    return this.entity.split(".")[0];
  }

  private tap() {
    const d = this.domain;
    if (d === "switch" || d === "input_boolean" || d === "fan") {
      haptic("light");
      const next = this.stateObj?.state !== "on";
      this.optimistic({ on: next });
      this.hass.callService(d === "fan" ? "fan" : "homeassistant", next ? "turn_on" : "turn_off", { entity_id: this.entity });
      return;
    }
    if (d === "scene" || d === "script") {
      haptic("success");
      this.optimistic({ flash: true });
      this.hass.callService(d, "turn_on", { entity_id: this.entity });
      return;
    }
    if (d === "button") {
      haptic("success");
      this.optimistic({ flash: true });
      this.hass.callService("button", "press", { entity_id: this.entity });
      return;
    }
    moreInfo(this.entity);
  }

  render() {
    const s = this.stateObj;
    const avail = isAvailable(s);
    const pendingOn = this._pending?.on;
    const on = avail && (pendingOn ?? (s!.state === "on" || !!this._pending?.flash));
    const dc = s?.attributes.device_class as string | undefined;
    const color = ON_COLORS[dc ?? ""] ?? (this.domain === "switch" ? "var(--hc-green)" : "var(--hc-blue)");
    let sub = s ? formatState(this.hass, pendingOn === undefined ? s : { ...s, state: pendingOn ? "on" : "off" }) : "Missing";
    if (this.domain === "scene") sub = this._pending?.flash ? "Activated" : "Scene";
    const isNumeric = avail && !Number.isNaN(Number(s!.state)) && this.domain === "sensor";
    // Binary sensors are only "highlighted" when on; plain sensors show their value big.
    const highlight = on && (this.domain !== "binary_sensor" || dc !== "motion");
    return html`
      <div class="tile ${highlight ? "on" : ""} ${avail ? "" : "unavailable"}" role="button" tabindex="0" style="--c:${color}" aria-label="${this.displayName}, ${sub}">
        <div class="badge-icon">${s ? html`<ha-state-icon .hass=${this.hass} .stateObj=${s}></ha-state-icon>` : html`<ha-icon icon="mdi:help"></ha-icon>`}</div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub ${isNumeric ? "value" : ""}">${sub}</div>
        </div>
      </div>
    `;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
      }
      .tile {
        cursor: pointer;
        touch-action: pan-y;
      }
      .tile.on .badge-icon {
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
      }
      .sub.value {
        color: var(--hc-text);
        font-weight: 600;
      }
      .tile.on .sub.value {
        color: var(--hc-tile-on-text);
      }
    `,
  ];
}
customElements.define("hc-entity", HcEntity);

// ---------------------------------------------------------------- climate (incl. SmartIR ACs)

const HVAC: Record<string, { icon: string; label: string; color: string; verb: string }> = {
  cool: { icon: "mdi:snowflake", label: "Cool", color: "var(--hc-blue)", verb: "Cooling to" },
  heat: { icon: "mdi:fire", label: "Heat", color: "var(--hc-orange)", verb: "Heating to" },
  heat_cool: { icon: "mdi:sun-snowflake-variant", label: "Auto", color: "var(--hc-green)", verb: "Keeping" },
  auto: { icon: "mdi:thermostat-auto", label: "Auto", color: "var(--hc-green)", verb: "Keeping" },
  dry: { icon: "mdi:water-percent", label: "Dry", color: "var(--hc-teal)", verb: "Drying at" },
  fan_only: { icon: "mdi:fan", label: "Fan", color: "var(--hc-teal)", verb: "Fan" },
  off: { icon: "mdi:power", label: "Off", color: "var(--hc-text-2)", verb: "Off" },
};

export function climateLabel(s?: HassEntity): string {
  if (!s || !isAvailable(s)) return "AC unavailable";
  const m = HVAC[s.state] ?? HVAC.auto;
  if (s.state === "off") return "AC off";
  if (s.state === "fan_only") return "Fan on";
  return `${m.verb} ${s.attributes.temperature}°`;
}

class HcClimate extends EntityControl {
  static properties = { ...EntityControl.properties, sensor: { attribute: false } };
  /** Room temperature sensor(s) for the 24 h history strip. */
  declare sensor?: string | string[];
  private timer?: ReturnType<typeof setTimeout>;

  private get target(): number | undefined {
    return this._pending?.temperature ?? this.stateObj?.attributes.temperature;
  }

  private get mode(): string {
    return this._pending?.mode ?? this.stateObj?.state ?? "off";
  }

  private step(dir: number) {
    const a = this.stateObj!.attributes;
    const step = a.target_temp_step ?? 0.5;
    const next = Math.max(a.min_temp ?? 7, Math.min(a.max_temp ?? 35, (this.target ?? 21) + dir * step));
    haptic("selection");
    this.optimistic({ ...(this._pending ?? {}), temperature: next });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.hass.callService("climate", "set_temperature", { entity_id: this.entity, temperature: next }), 700);
  }

  private setMode(mode: string) {
    haptic("light");
    this.optimistic({ mode });
    this.hass.callService("climate", "set_hvac_mode", { entity_id: this.entity, hvac_mode: mode });
  }

  private power() {
    haptic("light");
    if (this.mode === "off") {
      const last = (this.stateObj!.attributes.hvac_modes as string[]).find((m) => m !== "off") ?? "auto";
      this.optimistic({ mode: last });
      this.hass.callService("climate", "turn_on", { entity_id: this.entity });
    } else {
      this.optimistic({ mode: "off" });
      this.hass.callService("climate", "turn_off", { entity_id: this.entity });
    }
  }

  render() {
    const s = this.stateObj;
    if (!s) return nothing;
    const avail = isAvailable(s);
    const mode = this.mode;
    const m = HVAC[mode] ?? HVAC.auto;
    const on = avail && mode !== "off";
    const modes = ((s.attributes.hvac_modes as string[]) ?? []).filter((x) => x !== "off");
    const cur = s.attributes.current_temperature;
    const status = !avail ? "Unavailable" : on ? climateLabel({ ...s, state: mode, attributes: { ...s.attributes, temperature: this.target } }) : "Off";
    return html`
      <div class="card ${on ? "on" : ""} ${avail ? "" : "unavailable"}" style="--c:${m.color}">
        <div class="top">
          <button class="badge-icon power" aria-label=${on ? "Turn off" : "Turn on"} @click=${this.power} ?disabled=${!avail}>
            <ha-icon .icon=${on ? m.icon : "mdi:power"}></ha-icon>
          </button>
          <button class="text" @click=${() => moreInfo(this.entity)}>
            <div class="name">${this.displayName}</div>
            <div class="sub">${status}${cur !== undefined ? html` · ${cur}° now` : nothing}</div>
          </button>
          <div class="stepper ${on ? "" : "dim"}">
            <button aria-label="Lower" @click=${() => this.step(-1)} ?disabled=${!avail}><ha-icon icon="mdi:minus"></ha-icon></button>
            <span class="target">${this.target ?? "–"}°</span>
            <button aria-label="Raise" @click=${() => this.step(1)} ?disabled=${!avail}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>
        </div>
        <div class="modes" role="radiogroup" aria-label="Mode">
          ${modes.map(
            (x) => html`<button
              role="radio"
              aria-checked=${x === mode ? "true" : "false"}
              class="mode ${x === mode ? "sel" : ""}"
              style="--c:${HVAC[x]?.color ?? "var(--hc-blue)"}"
              @click=${() => this.setMode(x)}
              ?disabled=${!avail}
            >
              <ha-icon .icon=${HVAC[x]?.icon ?? "mdi:thermostat"}></ha-icon><span>${HVAC[x]?.label ?? x}</span>
            </button>`,
          )}
        </div>
        ${this.sensor ? html`<hc-ac-history .hass=${this.hass} .climate=${this.entity} .sensor=${this.sensor} .target=${on ? this.target : undefined}></hc-ac-history>` : nothing}
      </div>
    `;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        grid-column: 1 / -1;
      }
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        transition: background 0.2s;
      }
      .card.unavailable {
        opacity: 0.5;
      }
      .top {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .power {
        width: 40px;
        height: 40px;
      }
      .on .power {
        background: var(--c);
        color: #fff;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        text-align: left;
        gap: 1px;
      }
      .stepper {
        display: flex;
        align-items: center;
        gap: 4px;
        background: var(--hc-fill);
        border-radius: 22px;
        padding: 3px;
      }
      .stepper.dim .target {
        color: var(--hc-text-2);
      }
      .stepper button {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .stepper button:active {
        background: var(--hc-fill-2);
      }
      .target {
        min-width: 44px;
        text-align: center;
        font-size: 20px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .modes {
        display: flex;
        gap: 6px;
      }
      .mode {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 8px 0 6px;
        border-radius: var(--hc-radius-sm);
        background: var(--hc-fill);
        font-size: 12px;
        font-weight: 600;
        color: var(--hc-text-2);
        transition: background 0.2s, color 0.2s;
      }
      .mode ha-icon {
        --mdc-icon-size: 20px;
      }
      .mode.sel {
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
      }
      .card:not(.on) .mode.sel {
        background: var(--hc-fill-2);
        color: var(--hc-text);
      }
    `,
  ];
}
customElements.define("hc-climate", HcClimate);

// ---------------------------------------------------------------- media player

const MEDIA_ICONS: Record<string, string> = { tv: "mdi:television", receiver: "mdi:audio-video", speaker: "mdi:speaker" };

const F = { PAUSE: 1, VOLUME_SET: 4, PREVIOUS: 16, NEXT: 32, TURN_ON: 128, TURN_OFF: 256, PLAY: 16384 };

class HcMedia extends EntityControl {
  private detach?: () => void;
  private startVol = 0;
  declare _vol?: number;
  static properties = { ...EntityControl.properties, _vol: { state: true } };

  private has(f: number) {
    return ((this.stateObj?.attributes.supported_features ?? 0) & f) === f;
  }

  firstUpdated() {
    this.bindVolume();
  }

  updated() {
    this.bindVolume();
  }

  private bindVolume() {
    const bar = this.renderRoot.querySelector<HTMLElement>(".volume");
    if (!bar || (bar as any)._bound) return;
    (bar as any)._bound = true;
    this.detach?.();
    this.detach = attachGesture(bar, {
      dragStart: () => {
        this.startVol = Math.round((this.stateObj?.attributes.volume_level ?? 0) * 100);
        return true;
      },
      drag: (dx, w) => {
        this._vol = Math.round(Math.max(0, Math.min(100, this.startVol + (dx / w) * 100)));
      },
      dragEnd: () => {
        const v = this._vol ?? 0;
        this.optimistic({ vol: v });
        this._vol = undefined;
        this.hass.callService("media_player", "volume_set", { entity_id: this.entity, volume_level: v / 100 });
      },
      tap: () => {},
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.detach?.();
    this.detach = undefined;
    const bar = this.renderRoot.querySelector<HTMLElement>(".volume");
    if (bar) (bar as any)._bound = false;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) this.bindVolume();
  }

  private call(service: string) {
    haptic("light");
    if (service === "media_play_pause") this.optimistic({ state: this.stateObj?.state === "playing" ? "paused" : "playing" });
    this.hass.callService("media_player", service, { entity_id: this.entity });
  }

  render() {
    const s = this.stateObj;
    if (!s) return nothing;
    const avail = isAvailable(s);
    const state = this._pending?.state ?? s.state;
    const a = s.attributes;
    const off = !avail || state === "off" || state === "standby";
    const title = a.media_title as string | undefined;
    const art = off ? undefined : entityPicture(this.hass, s);
    const artist = (a.media_artist ?? a.media_series_title ?? a.app_name ?? a.source) as string | undefined;
    const playing = state === "playing";
    const vol = this._vol ?? this._pending?.vol ?? (a.volume_level !== undefined ? Math.round(a.volume_level * 100) : undefined);
    const sub = !avail ? "Unavailable" : off ? "Off" : title ? artist ?? (playing ? "Playing" : "Paused") : formatState(this.hass, s);
    return html`
      <div class="card ${!off ? "on" : ""}" style=${art && title ? `--art:url("${art}")` : ""}>
        ${art && title ? html`<div class="bg"></div>` : nothing}
        <div class="row">
          <button class="art" @click=${() => moreInfo(this.entity)} aria-label="Details">
            ${art ? html`<img src=${art} alt="" loading="lazy" />` : html`<ha-icon .icon=${a.icon ?? MEDIA_ICONS[a.device_class] ?? "mdi:play-box-outline"}></ha-icon>`}
          </button>
          <button class="text" @click=${() => moreInfo(this.entity)}>
            <div class="name">${title ?? this.displayName}</div>
            <div class="sub">${title ? `${this.displayName} · ${sub}` : sub}</div>
          </button>
          <div class="ctl">
            ${!off && this.has(F.PREVIOUS) && title
              ? html`<button aria-label="Previous" @click=${() => this.call("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>`
              : nothing}
            ${!off && (this.has(F.PAUSE) || this.has(F.PLAY)) && (title || state === "paused" || playing)
              ? html`<button class="pp" aria-label=${playing ? "Pause" : "Play"} @click=${() => this.call("media_play_pause")}>
                  <ha-icon .icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon>
                </button>`
              : nothing}
            ${!off && this.has(F.NEXT) && title
              ? html`<button aria-label="Next" @click=${() => this.call("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>`
              : nothing}
            ${avail && ((off && this.has(F.TURN_ON)) || (!off && this.has(F.TURN_OFF) && !title))
              ? html`<button aria-label=${off ? "Turn on" : "Turn off"} @click=${() => this.call(off ? "turn_on" : "turn_off")}><ha-icon icon="mdi:power"></ha-icon></button>`
              : nothing}
          </div>
        </div>
        ${!off && vol !== undefined && this.has(F.VOLUME_SET)
          ? html`<div class="volume ${this._vol !== undefined ? "dragging" : ""}" role="slider" aria-label="Volume" aria-valuenow=${vol} tabindex="0">
              <div class="fill" style="width:${vol}%"></div>
              <ha-icon icon=${vol === 0 ? "mdi:volume-off" : vol < 40 ? "mdi:volume-low" : "mdi:volume-high"}></ha-icon>
              <span>${vol}%</span>
            </div>`
          : nothing}
      </div>
    `;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        grid-column: 1 / -1;
      }
      .card {
        position: relative;
        overflow: hidden;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bg {
        position: absolute;
        inset: -40px;
        background: var(--art) center / cover;
        filter: blur(40px) saturate(1.4);
        opacity: 0.35;
        pointer-events: none;
      }
      .row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .art {
        flex: none;
        width: 48px;
        height: 48px;
        border-radius: 10px;
        overflow: hidden;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        color: var(--hc-text-2);
      }
      .on .art {
        color: var(--hc-purple);
      }
      .art img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        text-align: left;
        gap: 1px;
      }
      .ctl {
        display: flex;
        align-items: center;
        gap: 2px;
      }
      .ctl button {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .ctl button:active {
        background: var(--hc-fill-2);
      }
      .ctl .pp {
        background: var(--hc-fill);
      }
      .ctl ha-icon {
        --mdc-icon-size: 26px;
      }
      .volume {
        position: relative;
        height: 34px;
        border-radius: 12px;
        background: var(--hc-fill);
        overflow: hidden;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px;
        font-size: 13px;
        font-weight: 600;
        touch-action: pan-y;
        cursor: ew-resize;
      }
      .volume .fill {
        position: absolute;
        inset: 0 auto 0 0;
        background: var(--hc-fill-2);
        transition: width 0.2s;
      }
      .volume.dragging .fill {
        transition: none;
      }
      .volume ha-icon,
      .volume span {
        position: relative;
      }
      .volume ha-icon {
        --mdc-icon-size: 18px;
      }
    `,
  ];
}
customElements.define("hc-media", HcMedia);

// ---------------------------------------------------------------- scene chip

class HcScene extends EntityControl {
  private run() {
    haptic("success");
    this.optimistic({ flash: true });
    this.hass.callService("scene", "turn_on", { entity_id: this.entity });
    setTimeout(() => (this._pending = undefined), 1200);
  }

  render() {
    const s = this.stateObj;
    return html`<button class="chip ${this._pending?.flash ? "flash" : ""}" @click=${this.run}>
      ${s ? html`<ha-state-icon .hass=${this.hass} .stateObj=${s}></ha-state-icon>` : nothing}${this.displayName}
    </button>`;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        flex: none;
      }
      .chip {
        height: 38px;
        border-radius: 19px;
      }
      ha-state-icon {
        --mdc-icon-size: 18px;
        color: var(--hc-yellow);
      }
      .flash {
        background: var(--hc-tile-on);
        color: var(--hc-tile-on-text);
      }
    `,
  ];
}
customElements.define("hc-scene", HcScene);

// ---------------------------------------------------------------- embedded HA card

interface CardHelpers {
  createCardElement(config: Record<string, unknown>): HTMLElement & { hass?: Hass };
}
let helpers: Promise<CardHelpers> | undefined;

class HcEmbed extends HTMLElement {
  private _hass?: Hass;
  private _config?: Record<string, unknown>;
  private card?: HTMLElement & { hass?: Hass };

  set hass(h: Hass) {
    this._hass = h;
    if (this.card) this.card.hass = h;
  }

  set config(cfg: Record<string, unknown>) {
    if (cfg === this._config) return;
    this._config = cfg;
    helpers ??= (window as any).loadCardHelpers();
    helpers!.then((h) => {
      if (this._config !== cfg) return;
      this.card = h.createCardElement(cfg);
      if (this._hass) this.card.hass = this._hass;
      this.replaceChildren(this.card);
    });
  }
}
customElements.define("hc-embed", HcEmbed);
