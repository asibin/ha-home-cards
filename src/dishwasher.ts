import { css, html, nothing, svg } from "lit";
import { HcCard } from "./base.ts";
import { formatTime, haptic } from "./ha.ts";
import { clock, dishwasherView, entityIds, programs, secondsToMidnight, shortDuration, type DishwasherConfig, type DishwasherView, type ProgramItem } from "./dishwasher-model.ts";
import { shared, tokens } from "./styles.ts";

const R = 40;
const C = 2 * Math.PI * R;

/**
 * A Home Connect dishwasher: a ring for the state at a glance (programme, countdown or
 * progress), a row of your few programmes and one split button, Start now | 00:00.
 * The door and Remote Start decide whether it can start; the card says why when not.
 */
class HomeDishwasher extends HcCard {
  static properties = { ...HcCard.properties, _pick: { state: true }, _busy: { state: true }, _error: { state: true }, _confirm: { state: true } };
  declare _pick?: string;
  declare _busy?: "now" | "midnight" | "stop";
  declare _error?: string;
  declare _confirm: boolean;
  private tick?: ReturnType<typeof setInterval>;
  private confirmTimer?: ReturnType<typeof setTimeout>;

  private get cfg(): DishwasherConfig {
    return this._config as DishwasherConfig;
  }

  private get ids() {
    return entityIds(this.cfg);
  }

  protected watched() {
    return Object.values(this.ids);
  }

  connectedCallback() {
    super.connectedCallback();
    this.tick = setInterval(() => this.requestUpdate(), 30_000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.tick);
    clearTimeout(this.confirmTimer);
  }

  private list(): ProgramItem[] {
    return programs(this.cfg, this.hass.states[this.ids.selected]?.attributes.options ?? []);
  }

  private picked(list: ProgramItem[]): ProgramItem | undefined {
    const sel = this.hass.states[this.ids.selected]?.state;
    return list.find((p) => p.program === this._pick) ?? list.find((p) => p.program === sel) ?? list[0];
  }

  private label(key?: string): string {
    if (!key) return "";
    const p = programs({ programs: [key] })[0];
    const own = this.list().find((x) => x.program === key) ?? p;
    return [own.name, own.detail].filter(Boolean).join(" ");
  }

  private deviceId(): string | undefined {
    return this.cfg.device_id ?? this.hass.entities?.[this.ids.operation]?.device_id ?? undefined;
  }

  private async start(when: "now" | "midnight", program: string) {
    const device_id = this.deviceId();
    if (!device_id) {
      this._error = "Can't find the dishwasher's device";
      return;
    }
    haptic("success");
    this._busy = when;
    this._error = undefined;
    const data: Record<string, unknown> = { device_id, affects_to: "active_program", program };
    if (when === "midnight") data.b_s_h_common_option_start_in_relative = secondsToMidnight(new Date());
    try {
      await this.hass.callService("home_connect", "set_program_and_options", data);
    } catch (e: any) {
      haptic("failure");
      this._error = `Couldn't start: ${e?.message ?? e}`;
    } finally {
      this._busy = undefined;
    }
  }

  private async stop() {
    if (!this._confirm) {
      haptic("warning");
      this._confirm = true;
      clearTimeout(this.confirmTimer);
      this.confirmTimer = setTimeout(() => (this._confirm = false), 3000);
      return;
    }
    this._confirm = false;
    this._busy = "stop";
    this._error = undefined;
    try {
      await this.hass.callService("button", "press", { entity_id: this.ids.stop });
    } catch (e: any) {
      this._error = `Couldn't stop: ${e?.message ?? e}`;
    } finally {
      this._busy = undefined;
    }
  }

  private ring(v: DishwasherView, pick?: ProgramItem) {
    const now = Date.now();
    const arc = (frac: number, cls: string) =>
      svg`<circle class="arc ${cls}" cx="46" cy="46" r=${R} stroke-dasharray="${Math.max(0.001, frac) * C} ${C}" transform="rotate(-90 46 46)"></circle>`;
    let track = "track";
    let fill = nothing as unknown;
    let mid = html``;
    switch (v.phase) {
      case "offline":
        mid = html`<ha-icon class="dim" icon="mdi:wifi-off"></ha-icon>`;
        break;
      case "error":
        track = "track bad";
        mid = html`<ha-icon class="bad" icon="mdi:alert-circle-outline"></ha-icon>`;
        break;
      case "scheduled":
        fill = arc(v.frac ?? 0, "night");
        mid = v.startAt ? html`<b>${clock(v.startAt.getTime() - now)}</b><small>to start</small>` : html`<ha-icon class="night" icon="mdi:weather-night"></ha-icon>`;
        break;
      case "running":
      case "paused":
      case "attention":
        fill = arc(v.frac ?? 0, v.phase === "attention" ? "warn" : "run");
        mid =
          v.progress !== undefined
            ? html`<b>${Math.round(v.progress)}%</b><small>${v.endsAt ? `${shortDuration(v.endsAt.getTime() - now)} left` : v.phase === "paused" ? "paused" : ""}</small>`
            : html`<ha-icon icon="mdi:dishwasher"></ha-icon>`;
        break;
      case "finished":
        if (!v.doorOpen) {
          track = "track ok";
          mid = html`<ha-icon class="ok" icon="mdi:check"></ha-icon>`;
          break;
        }
      // falls through
      default:
        if (v.doorOpen) {
          track = "track warn";
          mid = html`<ha-icon class="warn" icon="mdi:door-open"></ha-icon>`;
        } else if (pick) mid = html`<b class=${pick.name.length > 6 ? "long" : ""}>${pick.name}</b>${pick.detail ? html`<small>${pick.detail}</small>` : nothing}`;
    }
    return html`<div class="ring">
      <svg viewBox="0 0 92 92" aria-hidden="true"><circle class=${track} cx="46" cy="46" r=${R}></circle>${fill}</svg>
      <div class="mid">${mid}</div>
    </div>`;
  }

  private status(v: DishwasherView): { text: string; cls?: string; more?: string } {
    const t = (d?: Date) => (d ? formatTime(this.hass, d) : "");
    const prog = this.label(v.activeProgram);
    switch (v.phase) {
      case "offline":
        return { text: "Offline", cls: "dim" };
      case "error":
        return { text: "Error · check the dishwasher", cls: "bad" };
      case "scheduled":
        return { text: [prog, v.startAt ? `at ${t(v.startAt)}` : "starts later"].filter(Boolean).join(" "), cls: "night", more: v.endsAt ? `Ends ${t(v.endsAt)}` : undefined };
      case "running":
      case "paused":
      case "attention":
        return {
          text: [prog, v.endsAt ? `ends ${t(v.endsAt)}` : ""].filter(Boolean).join(" · ") || "Running",
          cls: v.phase === "attention" ? "warn" : undefined,
          more: v.phase === "paused" ? "Paused" : v.phase === "attention" ? "Needs attention" : "Door locked",
        };
      case "finished":
        return v.doorOpen ? { text: "Door open", cls: "warn" } : { text: `Finished at ${t(v.since)}`, cls: "ok", more: "Open the door to let it dry" };
      default:
        return v.doorOpen ? { text: "Door open", cls: "warn" } : { text: "Ready · Door closed" };
    }
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const v = dishwasherView(this.hass.states, this.ids, new Date());
    const list = this.list();
    const pick = this.picked(list);
    const st = this.status(v);
    const name = this.cfg.name ?? "Dishwasher";
    const busy = !!this._busy;
    const off = !!v.blocked || busy || !pick;
    return html`<div class="card">
      <div class="top">
        ${this.ring(v, pick)}
        <div class="info">
          <div class="t">${name}</div>
          <div class="s ${st.cls ?? ""}">${st.text}</div>
          ${st.more ? html`<div class="s">${st.more}</div>` : nothing}
          ${v.phase === "offline" ? nothing : v.warnings.map((w) => html`<div class="s warn">${w}</div>`)}
        </div>
      </div>
      ${v.startable
        ? html`<div class="pick" role="radiogroup" aria-label="Programme" style="grid-template-columns:repeat(${Math.min(list.length, 3)},minmax(0,1fr))">
              ${list.map(
                (p) => html`<button
                  role="radio"
                  aria-checked=${p === pick ? "true" : "false"}
                  class=${p === pick ? "sel" : ""}
                  @click=${() => {
                    haptic("selection");
                    this._pick = p.program;
                  }}
                >
                  ${p.name}${p.detail ? html`<small>${p.detail}</small>` : nothing}
                </button>`,
              )}
            </div>
            <div class="split ${off ? "dis" : ""}">
              <button class="go" ?disabled=${off} @click=${() => pick && this.start("now", pick.program)}>
                <ha-icon icon="mdi:play"></ha-icon>${this._busy === "now" ? "Starting…" : "Start now"}
              </button>
              <button class="night" ?disabled=${off} aria-label="Start at midnight" @click=${() => pick && this.start("midnight", pick.program)}>
                <ha-icon icon="mdi:weather-night"></ha-icon>${this._busy === "midnight" ? "…" : "00:00"}
              </button>
            </div>
            ${v.blocked ? html`<div class="why"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${v.blocked}</div>` : nothing}`
        : v.phase === "scheduled" || v.phase === "running" || v.phase === "paused" || v.phase === "attention"
          ? html`<button class="b stop ${this._confirm ? "confirm" : ""}" ?disabled=${busy} @click=${this.stop}>
              ${this._confirm ? (v.phase === "scheduled" ? "Tap again to cancel" : "Tap again to stop") : v.phase === "scheduled" ? "Cancel" : "Stop"}
            </button>`
          : nothing}
      ${this._error ? html`<div class="why bad">${this._error}</div>` : nothing}
    </div>`;
  }

  getCardSize() {
    return 4;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        --dw-warn: #b25000;
        --dw-ok: #248a3d;
        --dw-bad: #d70015;
        --dw-night: #5856d6;
        --dw-night-text: #5856d6;
        --dw-sel: #1c1c1e;
        --dw-sel-text: #fff;
        --dw-dis: rgba(120, 120, 128, 0.16);
        --dw-dis-text: rgba(60, 60, 67, 0.5);
      }
      :host([dark]) {
        --dw-warn: #ffb340;
        --dw-ok: #30d158;
        --dw-bad: #ff6961;
        --dw-night: #5e5ce6;
        --dw-night-text: #8e8cff;
        --dw-sel: #f5f5f7;
        --dw-sel-text: #1c1c1e;
        --dw-dis: rgba(118, 118, 128, 0.24);
        --dw-dis-text: rgba(235, 235, 245, 0.42);
      }
      .card {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 16px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
      }
      .top {
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .ring {
        width: 92px;
        height: 92px;
        position: relative;
        flex: none;
      }
      .ring svg {
        position: absolute;
        inset: 0;
      }
      .ring circle {
        fill: none;
        stroke-width: 7;
      }
      .track {
        stroke: var(--hc-fill);
      }
      .track.warn {
        stroke: color-mix(in srgb, var(--dw-warn) 22%, transparent);
      }
      .track.bad {
        stroke: color-mix(in srgb, var(--dw-bad) 22%, transparent);
      }
      .track.ok {
        stroke: var(--dw-ok);
      }
      .arc {
        stroke-linecap: round;
        transition: stroke-dasharray 0.6s ease;
      }
      .arc.run {
        stroke: var(--hc-blue);
      }
      .arc.night {
        stroke: var(--dw-night);
      }
      .arc.warn {
        stroke: var(--dw-warn);
      }
      .mid {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
      .mid b {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 1.1;
      }
      .mid b.long {
        font-size: 16px;
      }
      .mid small {
        font-size: 11px;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .mid ha-icon {
        --mdc-icon-size: 32px;
      }
      .info {
        min-width: 0;
      }
      .t {
        font-size: 17px;
        font-weight: 600;
      }
      .s {
        font-size: 13px;
        line-height: 1.35;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .warn {
        color: var(--dw-warn);
      }
      .ok {
        color: var(--dw-ok);
      }
      .bad {
        color: var(--dw-bad);
      }
      .night {
        color: var(--dw-night-text);
      }
      .dim {
        color: var(--hc-text-3);
      }
      .pick {
        display: grid;
        gap: 6px;
      }
      .pick button {
        height: 52px;
        border-radius: 12px;
        background: var(--hc-fill);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        font-weight: 600;
        line-height: 1.2;
        transition: background 0.15s ease;
      }
      .pick small {
        font-size: 11px;
        font-weight: 500;
        color: var(--hc-text-2);
      }
      .pick .sel {
        background: var(--dw-sel);
        color: var(--dw-sel-text);
      }
      .pick .sel small {
        color: var(--dw-sel-text);
        opacity: 0.7;
      }
      .split {
        display: flex;
        height: 48px;
        border-radius: 14px;
        overflow: hidden;
        gap: 2px;
      }
      .split button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        font-size: 15px;
        font-weight: 600;
        color: #fff;
      }
      .split ha-icon {
        --mdc-icon-size: 18px;
      }
      .split .go {
        flex: 3;
        background: var(--hc-blue);
      }
      .split .night {
        flex: 2;
        background: var(--dw-night);
      }
      .split.dis button {
        flex: 1;
        background: var(--dw-dis);
        color: var(--dw-dis-text);
        cursor: not-allowed;
      }
      .split.dis ha-icon {
        display: none;
      }
      .why {
        display: flex;
        gap: 6px;
        align-items: center;
        margin-top: -6px;
        font-size: 13px;
        color: var(--dw-warn);
      }
      .why ha-icon {
        --mdc-icon-size: 16px;
      }
      .b {
        height: 44px;
        border-radius: 12px;
        background: var(--hc-fill);
        font-size: 15px;
        font-weight: 600;
      }
      .stop {
        color: var(--dw-bad);
      }
      .stop.confirm {
        background: var(--dw-bad);
        color: #fff;
      }
    `,
  ];
}
customElements.define("home-dishwasher", HomeDishwasher);
(window as any).customCards = (window as any).customCards ?? [];
(window as any).customCards.push({ type: "home-dishwasher", name: "Home: dishwasher", description: "Home Connect dishwasher: your few programmes, start now or at midnight, door-aware" });
