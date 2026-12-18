import { css, html, nothing } from "lit";
import { HcCard } from "./base.ts";
import { haptic, isAvailable } from "./ha.ts";
import { shared, tokens } from "./styles.ts";

/** Android TV remote commands (androidtv_remote's remote.send_command). */
const DEFAULT_COMMANDS: Record<string, string> = {
  up: "DPAD_UP",
  down: "DPAD_DOWN",
  left: "DPAD_LEFT",
  right: "DPAD_RIGHT",
  center: "DPAD_CENTER",
  back: "BACK",
  home: "HOME",
  play_pause: "MEDIA_PLAY_PAUSE",
  volume_up: "VOLUME_UP",
  volume_down: "VOLUME_DOWN",
  rewind: "MEDIA_REWIND",
  fast_forward: "MEDIA_FAST_FORWARD",
};

const REPEATS = new Set(["up", "down", "left", "right", "volume_up", "volume_down"]);

/** Apple TV Remote-style pad: round d-pad with OK in the middle, hold arrows/volume to repeat. */
class HomeRemote extends HcCard {
  private repeat?: ReturnType<typeof setTimeout>;

  protected watched() {
    return [this._config?.entity];
  }

  private get commands(): Record<string, string> {
    return { ...DEFAULT_COMMANDS, ...(this._config?.commands ?? {}) };
  }

  private send(key: string) {
    const command = this.commands[key];
    if (!command) return;
    haptic("selection");
    this.hass.callService("remote", "send_command", { entity_id: this._config.entity, command });
  }

  private press(e: PointerEvent, key: string) {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    this.send(key);
    if (!REPEATS.has(key)) return;
    const loop = (delay: number) => {
      this.repeat = setTimeout(() => {
        this.send(key);
        loop(150);
      }, delay);
    };
    loop(450);
  }

  private release() {
    clearTimeout(this.repeat);
    this.repeat = undefined;
  }

  private btn(key: string, icon: string, label: string, cls = "") {
    return html`<button
      class="b ${cls}"
      aria-label=${label}
      @pointerdown=${(e: PointerEvent) => this.press(e, key)}
      @pointerup=${this.release}
      @pointercancel=${this.release}
      @pointerleave=${this.release}
      @keydown=${(e: KeyboardEvent) => (e.key === "Enter" || e.key === " ") && this.send(key)}
    >
      <ha-icon .icon=${icon}></ha-icon>
    </button>`;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.release();
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const s = this.hass.states[this._config.entity];
    const avail = isAvailable(s);
    return html`<div class="remote ${avail ? "" : "unavailable"}">
      ${this._config.title ? html`<div class="title">${this._config.title}</div>` : nothing}
      <div class="pad">
        ${this.btn("up", "mdi:chevron-up", "Up", "dir up")} ${this.btn("left", "mdi:chevron-left", "Left", "dir left")}
        ${this.btn("center", "mdi:circle-small", "OK", "ok")} ${this.btn("right", "mdi:chevron-right", "Right", "dir right")}
        ${this.btn("down", "mdi:chevron-down", "Down", "dir down")}
      </div>
      <div class="row">
        ${this.btn("back", "mdi:arrow-left", "Back")} ${this.btn("home", "mdi:home-outline", "Home")} ${this.btn("play_pause", "mdi:play-pause", "Play or pause")}
      </div>
      <div class="row">
        ${this.btn("rewind", "mdi:rewind", "Rewind")}
        <div class="vol">${this.btn("volume_down", "mdi:minus", "Volume down")}<ha-icon icon="mdi:volume-high"></ha-icon>${this.btn("volume_up", "mdi:plus", "Volume up")}</div>
        ${this.btn("fast_forward", "mdi:fast-forward", "Fast forward")}
      </div>
    </div>`;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
      }
      .remote {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        padding: 18px 12px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
      }
      .unavailable {
        opacity: 0.5;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--hc-text-2);
      }
      .pad {
        position: relative;
        width: 210px;
        height: 210px;
        border-radius: 50%;
        background: var(--hc-fill);
        touch-action: none;
      }
      .b {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: var(--hc-fill);
        color: var(--hc-text);
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        transition: background 0.1s, transform 0.1s;
      }
      .b:active {
        background: var(--hc-fill-2);
        transform: scale(0.94);
      }
      .dir {
        position: absolute;
        background: transparent;
        color: var(--hc-text-2);
      }
      .dir ha-icon {
        --mdc-icon-size: 30px;
      }
      .up {
        top: 6px;
        left: 77px;
      }
      .down {
        bottom: 6px;
        left: 77px;
      }
      .left {
        left: 6px;
        top: 77px;
      }
      .right {
        right: 6px;
        top: 77px;
      }
      .ok {
        position: absolute;
        left: 60px;
        top: 60px;
        width: 90px;
        height: 90px;
        background: var(--hc-fill-2);
      }
      .ok ha-icon {
        --mdc-icon-size: 34px;
      }
      .row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
      }
      .vol {
        display: flex;
        align-items: center;
        gap: 4px;
        border-radius: 28px;
        background: var(--hc-fill);
        color: var(--hc-text-2);
      }
      .vol .b {
        background: transparent;
        color: var(--hc-text);
      }
      .vol ha-icon {
        --mdc-icon-size: 18px;
      }
    `,
  ];
}
customElements.define("home-remote", HomeRemote);
(window as any).customCards = (window as any).customCards ?? [];
(window as any).customCards.push({ type: "home-remote", name: "Home: remote", description: "Apple TV Remote-style pad for an Android TV remote entity" });
