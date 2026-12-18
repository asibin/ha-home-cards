import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { haRoot, type Hass } from "./ha.ts";
import { sheetStyles, shared, tokens } from "./styles.ts";

export interface SheetContent {
  key: string;
  title: string;
  icon?: string;
  subtitle?: (hass: Hass) => string;
  render: (hass: Hass) => TemplateResult;
  /** Entity ids the content shows; null = re-render on every update. */
  watched?: () => Iterable<string> | null;
}

/**
 * Room / category sheet. Bottom sheet on narrow screens (drag the header down
 * to close), side panel on wide ones. Lives in <home-assistant>'s shadow root
 * so more-info and other HA events from inside it still work, and pushes a
 * history entry so the back button/gesture closes it.
 */
class HcSheet extends LitElement {
  static properties = { hass: { attribute: false }, content: { attribute: false }, _open: { state: true } };
  declare hass?: Hass;
  declare content?: SheetContent;
  declare _open: boolean;
  private dragStart?: number;
  private dragY = 0;
  private pushed = false;
  private onPop = () => this.close(true);
  private onKey = (e: KeyboardEvent) => e.key === "Escape" && this.close();

  constructor() {
    super();
    this._open = false;
  }

  show(content: SheetContent) {
    const replacing = this._open;
    this.content = content;
    this._open = true;
    if (!replacing) {
      history.pushState({ ...(history.state ?? {}), hcSheet: true }, "");
      this.pushed = true;
      window.addEventListener("popstate", this.onPop);
      window.addEventListener("keydown", this.onKey);
    }
    this.updateComplete.then(() => this.renderRoot.querySelector<HTMLElement>(".body")?.scrollTo(0, 0));
  }

  close(fromHistory = false) {
    if (!this._open) return;
    this._open = false;
    window.removeEventListener("popstate", this.onPop);
    window.removeEventListener("keydown", this.onKey);
    if (this.pushed && !fromHistory) history.back();
    this.pushed = false;
    setTimeout(() => {
      if (!this._open) this.content = undefined;
    }, 320);
  }

  protected shouldUpdate(changed: Map<string, unknown>) {
    if (!changed.has("hass") || changed.size > 1 || !this.content) return true;
    const old = changed.get("hass") as Hass | undefined;
    const ids = this.content.watched?.();
    if (!old || !ids) return true;
    for (const id of ids) if (old.states[id] !== this.hass!.states[id]) return true;
    return false;
  }

  protected willUpdate() {
    this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
    this.toggleAttribute("open", this._open);
  }

  private dragDown(e: PointerEvent) {
    if (window.innerWidth >= 760 || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    this.dragStart = e.clientY;
    this.dragY = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  private dragMove(e: PointerEvent) {
    if (this.dragStart === undefined) return;
    this.dragY = Math.max(0, e.clientY - this.dragStart);
    const panel = this.renderRoot.querySelector<HTMLElement>(".panel")!;
    panel.style.transition = "none";
    panel.style.transform = `translateY(${this.dragY}px)`;
  }

  private dragEnd() {
    if (this.dragStart === undefined) return;
    const panel = this.renderRoot.querySelector<HTMLElement>(".panel")!;
    panel.style.transition = "";
    panel.style.transform = "";
    this.dragStart = undefined;
    if (this.dragY > 90) this.close();
  }

  render() {
    const c = this.content;
    return html`
      <div class="backdrop" @click=${() => this.close()}></div>
      <section class="panel" role="dialog" aria-modal="true" aria-label=${c?.title ?? ""}>
        <header @pointerdown=${this.dragDown} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber"></div>
          ${c?.icon ? html`<div class="head-icon"><ha-icon .icon=${c.icon}></ha-icon></div>` : nothing}
          <div class="head-text">
            <h2>${c?.title}</h2>
            ${c?.subtitle && this.hass ? html`<div class="sub">${c.subtitle(this.hass)}</div>` : nothing}
          </div>
          <button class="close" aria-label="Close" @click=${() => this.close()}><ha-icon icon="mdi:close"></ha-icon></button>
        </header>
        <div class="body">${c && this.hass ? c.render(this.hass) : nothing}</div>
      </section>
    `;
  }

  static styles = [
    tokens,
    shared,
    sheetStyles,
    css`
      :host {
        position: fixed;
        inset: 0;
        z-index: 7;
        pointer-events: none;
      }
      :host([open]) {
        pointer-events: auto;
      }
      .backdrop {
        position: absolute;
        inset: 0;
        background: var(--hc-backdrop);
        opacity: 0;
        transition: opacity 0.28s;
      }
      :host([open]) .backdrop {
        opacity: 1;
      }
      .panel {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        max-height: calc(100% - 44px - env(safe-area-inset-top));
        min-height: 40%;
        display: flex;
        flex-direction: column;
        background: var(--hc-sheet);
        border-radius: 22px 22px 0 0;
        box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.25);
        transform: translateY(105%);
        transition: transform 0.34s cubic-bezier(0.32, 0.72, 0, 1);
      }
      :host([open]) .panel {
        transform: none;
      }
      @media (min-width: 760px) {
        .panel {
          left: auto;
          top: 12px;
          right: 12px;
          bottom: 12px;
          width: min(480px, calc(100% - 24px));
          max-height: none;
          border-radius: 22px;
          transform: translateX(calc(100% + 24px));
        }
      }
      header {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 22px 16px 12px 18px;
        touch-action: none;
        cursor: grab;
      }
      @media (min-width: 760px) {
        header {
          cursor: default;
          padding-top: 18px;
        }
        .grabber {
          display: none;
        }
      }
      .grabber {
        position: absolute;
        top: 7px;
        left: 50%;
        width: 36px;
        height: 5px;
        margin-left: -18px;
        border-radius: 3px;
        background: var(--hc-fill-2);
      }
      .head-icon {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        flex: none;
      }
      .head-text {
        flex: 1;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font-size: 22px;
        font-weight: 700;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .head-text .sub {
        font-size: 14px;
        color: var(--hc-text-2);
        font-weight: 500;
        white-space: normal;
      }
      .close {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: var(--hc-fill);
        color: var(--hc-text-2);
        display: grid;
        place-items: center;
        flex: none;
      }
      .close ha-icon {
        --mdc-icon-size: 18px;
      }
      .body {
        flex: 1;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 0 16px calc(24px + env(safe-area-inset-bottom));
      }
      .body > :first-child {
        margin-top: 4px;
      }
    `,
  ];
}
customElements.define("hc-sheet", HcSheet);

class SheetManager {
  private el?: HcSheet;
  private hass?: Hass;

  setHass(hass: Hass) {
    this.hass = hass;
    if (this.el) this.el.hass = hass;
  }

  open(content: SheetContent) {
    if (!this.el || !this.el.isConnected) {
      this.el = document.createElement("hc-sheet") as HcSheet;
      (haRoot()?.shadowRoot ?? document.body).appendChild(this.el);
    }
    this.el.hass = this.hass;
    this.el.show(content);
  }

  close() {
    this.el?.close();
  }
}

export const sheets = new SheetManager();
