import { css, html, nothing, type PropertyValues } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { HcCard } from "./base.ts";
import { haptic } from "./ha.ts";
import { matches, mmss, playerView, previousUid, rewriteImage, storiesFrom, tonight, type BrowseChild, type StoriesConfig, type Story, type TodoItem } from "./stories-model.ts";
import { shared, tokens } from "./styles.ts";

const VIEW_KEY = "home-stories-view";

/**
 * Bedtime stories from one Music Assistant album. Search, tap stories in the order the
 * children want (a to-do list keeps tonight's order, shared between phones), press Play:
 * they play in that order and the speaker stops after the last one. While they play,
 * the up-next list can be reordered, trimmed or added to.
 */
class HomeStories extends HcCard {
  static properties = {
    ...HcCard.properties,
    _stories: { state: true },
    _items: { state: true },
    _q: { state: true },
    _view: { state: true },
    _adding: { state: true },
    _error: { state: true },
    _drag: { state: true },
    _busy: { state: true },
    _confirmClear: { state: true },
  };
  declare _stories?: Story[];
  declare _items: TodoItem[];
  declare _q: string;
  declare _view: "list" | "tiles";
  declare _adding: boolean;
  declare _error?: string;
  declare _drag?: { uid: string; from: number; to: number; y0: number; h: number };
  declare _busy: boolean;
  declare _confirmClear: boolean;
  private confirmTimer?: ReturnType<typeof setTimeout>;
  private unsub?: Promise<() => void>;
  private tick?: ReturnType<typeof setInterval>;
  private syncTimer?: ReturnType<typeof setTimeout>;
  private tapFrom?: { x: number; y: number };
  private loading = false;

  constructor() {
    super();
    this._items = [];
    this._q = "";
    this._view = (localStorage.getItem(VIEW_KEY) as "list" | "tiles") || "list";
    this._adding = false;
    this._busy = false;
    this._confirmClear = false;
  }

  private get cfg(): StoriesConfig {
    return this._config as StoriesConfig;
  }

  setConfig(config: Record<string, any>) {
    for (const k of ["entity", "todo", "album"]) if (!config[k]) throw new Error(`home-stories needs \`${k}\``);
    super.setConfig(config);
    if (config.view && !localStorage.getItem(VIEW_KEY)) this._view = config.view;
  }

  protected watched() {
    return [this.cfg.entity, this.cfg.todo];
  }

  connectedCallback() {
    super.connectedCallback();
    this.tick = setInterval(() => {
      if (this.player().playing) this.requestUpdate();
    }, 1000);
    if (this.hass) this.subscribe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.tick);
    clearTimeout(this.syncTimer);
    clearTimeout(this.confirmTimer);
    this.unsub?.then((u) => u()).catch(() => {});
    this.unsub = undefined;
  }

  protected updated(changed: PropertyValues) {
    super.updated?.(changed);
    if (changed.has("hass") && this.hass) {
      this.subscribe();
      if (!this._stories && !this.loading) this.load();
    }
  }

  private subscribe() {
    if (this.unsub || !this.hass) return;
    this.unsub = this.hass.connection.subscribeMessage<{ items: TodoItem[] }>((m) => (this._items = m.items ?? []), {
      type: "todo/item/subscribe",
      entity_id: this.cfg.todo,
    });
    this.unsub.catch((e) => {
      this._error = `Can't read ${this.cfg.todo}: ${e?.message ?? e}`;
      this.unsub = undefined;
    });
  }

  private async load() {
    this.loading = true;
    try {
      const r = await this.hass.callWS<{ children?: BrowseChild[] }>({
        type: "media_player/browse_media",
        entity_id: this.cfg.entity,
        media_content_id: this.cfg.album,
        media_content_type: "album",
      });
      this._stories = storiesFrom(r.children ?? [], this.cfg);
      this._error = undefined;
    } catch (e: any) {
      this._error = `Can't load the stories: ${e?.message ?? e}`;
    } finally {
      this.loading = false;
    }
  }

  private byId(): Map<string, Story> {
    return new Map((this._stories ?? []).map((s) => [s.id, s]));
  }

  private player() {
    return playerView(this.hass?.states[this.cfg.entity], this.byId());
  }

  private img(s: Story | undefined, size: number) {
    return rewriteImage(s?.image, this.cfg.image_rewrite, size);
  }

  // --- actions -------------------------------------------------------------------------

  private async call(fn: () => Promise<unknown>, what: string) {
    try {
      this._error = undefined;
      await fn();
    } catch (e: any) {
      haptic("failure");
      this._error = `Couldn't ${what}: ${e?.message ?? e}`;
    }
  }

  /** While stories play, the rest of the queue follows the list (debounced over quick taps). */
  private changed() {
    if (!this.player().active) return;
    clearTimeout(this.syncTimer);
    this.syncTimer = setTimeout(
      () => this.call(() => this.hass.callService("script", "turn_on", { entity_id: this.cfg.sync_script ?? "script.story_time_sync" }), "update the queue"),
      1200,
    );
  }

  private async toggle(s: Story) {
    const mine = tonight(this._items, this.byId()).filter((t) => t.story.id === s.id);
    haptic("selection");
    if (mine.length) {
      const uids = mine.map((t) => t.item.uid);
      this._items = this._items.filter((i) => !uids.includes(i.uid));
      await this.call(() => this.hass.callService("todo", "remove_item", { entity_id: this.cfg.todo, item: uids }), "remove it");
    } else {
      const temp: TodoItem = { uid: `tmp-${s.id}`, summary: s.title, description: s.id, status: "needs_action" };
      this._items = [...this._items, temp];
      await this.call(() => this.hass.callService("todo", "add_item", { entity_id: this.cfg.todo, item: s.title, description: s.id }), "add it");
    }
    this.changed();
  }

  /**
   * The keyboard's Search key closes the keyboard. With exactly one match it also adds
   * that story (never removes it) and empties the search for the next one.
   */
  private onSearchKey(e: KeyboardEvent, shown: Story[]) {
    if (e.key !== "Enter" || e.isComposing) return;
    e.preventDefault();
    if (!this._q.trim() || shown.length !== 1) {
      (e.target as HTMLInputElement).blur(); // several matches: show the whole list
      return;
    }
    const queued = tonight(this._items, this.byId()).some((t) => t.story.id === shown[0].id);
    if (!queued) void this.toggle(shown[0]);
    this._q = ""; // keyboard stays up for the next story
  }

  private searchInput(): HTMLInputElement | null {
    return this.shadowRoot?.querySelector(".search input") ?? null;
  }

  private typing(): boolean {
    const input = this.searchInput();
    return !!input && this.shadowRoot?.activeElement === input;
  }

  /** Select the search text, so typing the next name replaces it. */
  private selectQuery() {
    const input = this.searchInput();
    if (input?.value) setTimeout(() => input.setSelectionRange(0, input.value.length), 30);
  }

  /** Tapping a story: toggle it; while typing, keep the keyboard and select the query. */
  private async pick(s: Story) {
    const typing = this.typing();
    await this.toggle(s);
    if (typing) this.selectQuery();
  }

  private touchStart(e: TouchEvent) {
    const t = e.touches[0];
    this.tapFrom = t ? { x: t.clientX, y: t.clientY } : undefined;
  }

  /**
   * iOS closes the keyboard when a button is tapped. While typing, a tap (not a scroll)
   * is handled here and its click cancelled, so the search keeps focus.
   */
  private touchEnd(e: TouchEvent, action: () => void) {
    const t = e.changedTouches[0];
    if (!this.typing() || !t || !this.tapFrom) return;
    if (Math.hypot(t.clientX - this.tapFrom.x, t.clientY - this.tapFrom.y) > 10) return;
    e.preventDefault();
    action();
  }

  /** Mouse: keep focus in the search while clicking a story. */
  private keepFocus(e: MouseEvent) {
    if (this.typing()) e.preventDefault();
  }

  private clearSearch() {
    this._q = "";
    this.searchInput()?.focus();
  }

  private async removeItem(uid: string) {
    haptic("selection");
    this._items = this._items.filter((i) => i.uid !== uid);
    await this.call(() => this.hass.callService("todo", "remove_item", { entity_id: this.cfg.todo, item: uid }), "remove it");
    this.changed();
  }

  /** Clear sits next to Play, so it takes a second tap within 3 seconds. */
  private async clear() {
    const uids = tonight(this._items, this.byId()).map((t) => t.item.uid);
    if (!uids.length) return;
    if (!this._confirmClear) {
      haptic("warning");
      this._confirmClear = true;
      clearTimeout(this.confirmTimer);
      this.confirmTimer = setTimeout(() => (this._confirmClear = false), 3000);
      return;
    }
    clearTimeout(this.confirmTimer);
    this._confirmClear = false;
    haptic("success");
    this._items = this._items.filter((i) => !uids.includes(i.uid));
    await this.call(() => this.hass.callService("todo", "remove_item", { entity_id: this.cfg.todo, item: uids }), "clear the list");
    this.changed();
  }

  private async play() {
    haptic("success");
    this._busy = true;
    await this.call(
      () =>
        this.hass.callService("script", "turn_on", {
          entity_id: this.cfg.play_script ?? "script.story_time_play",
          variables: { volume: this.cfg.volume ?? 0.2 },
        }),
      "start the stories",
    );
    this._q = "";
    setTimeout(() => (this._busy = false), 4000);
  }

  private media(service: string, data: Record<string, unknown> = {}) {
    haptic("light");
    return this.call(() => this.hass.callService("media_player", service, { entity_id: this.cfg.entity, ...data }), "control the speaker");
  }

  // --- drag to reorder ------------------------------------------------------------------

  private dragStart(e: PointerEvent, uid: string, index: number) {
    const row = (e.currentTarget as HTMLElement).closest(".qrow") as HTMLElement | null;
    if (!row) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this._drag = { uid, from: index, to: index, y0: e.clientY, h: row.getBoundingClientRect().height + 6 };
    haptic("selection");
  }

  private dragMove(e: PointerEvent, count: number) {
    const d = this._drag;
    if (!d) return;
    const to = Math.max(0, Math.min(count - 1, d.from + Math.round((e.clientY - d.y0) / d.h)));
    if (to !== d.to) {
      haptic("selection");
      this._drag = { ...d, to };
    }
  }

  private async dragEnd(order: string[]) {
    const d = this._drag;
    this._drag = undefined;
    if (!d || d.to === d.from) return;
    const prev = previousUid(order, d.uid, d.to);
    const moved = [...order];
    moved.splice(d.from, 1);
    moved.splice(d.to, 0, d.uid);
    const byUid = new Map(this._items.map((i) => [i.uid, i]));
    this._items = [...moved.map((u) => byUid.get(u)!), ...this._items.filter((i) => !order.includes(i.uid))];
    await this.call(
      () => this.hass.callWS({ type: "todo/item/move", entity_id: this.cfg.todo, uid: d.uid, ...(prev ? { previous_uid: prev } : {}) }),
      "move it",
    );
    this.changed();
  }

  private setView(v: "list" | "tiles") {
    haptic("selection");
    this._view = v;
    localStorage.setItem(VIEW_KEY, v);
  }

  // --- render --------------------------------------------------------------------------

  render() {
    if (!this.hass) return nothing;
    const p = this.player();
    const list = tonight(this._items, this.byId());
    const pos = new Map<string, number>();
    list.forEach((t, i) => pos.has(t.story.id) || pos.set(t.story.id, i + 1));
    const showPicker = !p.active || this._adding;
    const vol = Math.round((this.cfg.volume ?? 0.2) * 100);
    const room = this.hass.states[this.cfg.entity]?.attributes.friendly_name ?? "Speaker";
    return html`
      <div class="card ${showPicker ? "" : "notray"} ${this.cfg.full_page ? "page" : ""}">
        <div class="hdr">
          <div class="htext">
            <h2>${this.cfg.title ?? "Story time"}</h2>
            <div class="sub"><span class="dot ${p.playing ? "on" : ""}"></span>${room} · ${p.active ? (p.playing ? "playing" : "paused") : `plays at ${vol}% volume`}</div>
          </div>
          ${showPicker
            ? html`<div class="seg" role="tablist">
                <button class=${this._view === "list" ? "sel" : ""} @click=${() => this.setView("list")} title="List" aria-label="List"><ha-icon icon="mdi:format-list-bulleted"></ha-icon></button>
                <button class=${this._view === "tiles" ? "sel" : ""} @click=${() => this.setView("tiles")} title="Covers" aria-label="Covers"><ha-icon icon="mdi:view-grid"></ha-icon></button>
              </div>`
            : nothing}
        </div>
        ${this._error ? html`<div class="err"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._error}</div>` : nothing}
        ${p.active ? this.nowPlaying(p, list.length) : nothing}
        ${p.active && !this._adding ? this.upNext(list, true) : nothing}
        ${showPicker ? this.picker(pos) : nothing}
        ${showPicker ? this.tray(list, p.active) : nothing}
      </div>
    `;
  }

  private nowPlaying(p: ReturnType<HomeStories["player"]>, left: number) {
    const s = p.story!;
    const frac = p.duration && p.position !== undefined ? Math.min(1, p.position / p.duration) : 0;
    const art = this.img(s, 300);
    return html`
      <div class="np" style=${art ? `--art:url("${art}")` : ""}>
        <div class="npbg"></div>
        <div class="nprow">
          ${art ? html`<img class="npart" src=${art} alt="" />` : html`<div class="npart ph">${s.title[0]}</div>`}
          <div class="nptext">
            <div class="lbl">Now playing · ${s.n}</div>
            <div class="nt">${s.title}</div>
            <div class="ns">${left ? `${left} more after this` : "The speaker stops after this one"}</div>
          </div>
        </div>
        <div class="prog"><i style="width:${frac * 100}%"></i></div>
        <div class="times"><span>${p.position !== undefined ? mmss(p.position) : ""}</span><span>${p.duration && p.position !== undefined ? `−${mmss(p.duration - p.position)}` : ""}</span></div>
        <div class="ctl">
          <button @click=${() => this.media("media_previous_track")} aria-label="Previous"><ha-icon icon="mdi:skip-previous"></ha-icon></button>
          <button class="pp" @click=${() => this.media("media_play_pause")} aria-label=${p.playing ? "Pause" : "Play"}><ha-icon .icon=${p.playing ? "mdi:pause" : "mdi:play"}></ha-icon></button>
          <button @click=${() => this.media("media_next_track")} aria-label="Next" ?disabled=${!left}><ha-icon icon="mdi:skip-next"></ha-icon></button>
        </div>
        <div class="vol">
          <ha-icon icon="mdi:volume-low"></ha-icon>
          <input
            type="range"
            min="0"
            max="100"
            .value=${String(Math.round((p.volume ?? 0) * 100))}
            @change=${(e: Event) => this.media("volume_set", { volume_level: Number((e.target as HTMLInputElement).value) / 100 })}
            aria-label="Volume"
          />
          <ha-icon icon="mdi:volume-high"></ha-icon>
        </div>
      </div>
    `;
  }

  private upNext(list: { item: TodoItem; story: Story }[], playing: boolean) {
    return html`
      <div class="sec">${playing ? "Up next" : "Tonight"}${list.length > 1 ? html` · <span>drag to reorder</span>` : nothing}</div>
      ${this.queueRows(list)}
      <button class="addbtn" @click=${() => ((this._adding = true), haptic("selection"))}><ha-icon icon="mdi:plus"></ha-icon>Add a story</button>
      <div class="end"><ha-icon icon="mdi:weather-night"></ha-icon>${list.length ? `Plays ${list.length} more, then the speaker stops` : "The speaker stops after this story"}</div>
    `;
  }

  private queueRows(list: { item: TodoItem; story: Story }[]) {
    if (!list.length) return nothing;
    const order = list.map((t) => t.item.uid);
    const d = this._drag;
    let shown = list;
    if (d) {
      shown = [...list];
      const [m] = shown.splice(d.from, 1);
      shown.splice(d.to, 0, m);
    }
    return html`<div class="q">
      ${repeat(
        shown,
        (t) => t.item.uid,
        (t, i) => html`<div class="qrow ${d?.uid === t.item.uid ? "dragging" : ""}">
          <span
            class="handle"
            @pointerdown=${(e: PointerEvent) => this.dragStart(e, t.item.uid, list.indexOf(t))}
            @pointermove=${(e: PointerEvent) => this.dragMove(e, list.length)}
            @pointerup=${() => this.dragEnd(order)}
            @pointercancel=${() => (this._drag = undefined)}
            ><ha-icon icon="mdi:drag-horizontal-variant"></ha-icon
          ></span>
          <span class="qn">${i + 1}</span>
          ${this.img(t.story, 96) ? html`<img class="qart" src=${this.img(t.story, 96)!} alt="" loading="lazy" />` : nothing}
          <span class="qt">${t.story.title}</span>
          <button class="x" @click=${() => this.removeItem(t.item.uid)} aria-label="Remove"><ha-icon icon="mdi:close"></ha-icon></button>
        </div>`,
      )}
    </div>`;
  }

  private picker(pos: Map<string, number>) {
    if (!this._stories) return html`<div class="loading">${this._error ? "" : "Loading stories…"}</div>`;
    const shown = this._stories.filter((s) => matches(s, this._q));
    const badge = (s: Story) => (pos.has(s.id) ? html`<span class="pos">${pos.get(s.id)}</span>` : html`<span class="add"><ha-icon icon="mdi:plus"></ha-icon></span>`);
    return html`
      <label class="search">
        <ha-icon icon="mdi:magnify"></ha-icon>
        <input
          type="search"
          placeholder="Search ${this._stories.length} stories"
          .value=${this._q}
          @input=${(e: Event) => (this._q = (e.target as HTMLInputElement).value)}
          autocomplete="off"
          enterkeyhint="search"
          @keydown=${(e: KeyboardEvent) => this.onSearchKey(e, shown)}
          @focus=${() => this.selectQuery()}
        />
        ${this._q
          ? html`<button
              class="clr"
              @mousedown=${(e: MouseEvent) => e.preventDefault()}
              @touchstart=${(e: TouchEvent) => this.touchStart(e)}
              @touchend=${(e: TouchEvent) => this.touchEnd(e, () => this.clearSearch())}
              @click=${() => this.clearSearch()}
              aria-label="Clear search"
            >
              <ha-icon icon="mdi:close-circle"></ha-icon>
            </button>`
          : nothing}
      </label>
      ${!shown.length ? html`<div class="loading">No story matches “${this._q}”</div>` : nothing}
      ${this._view === "tiles"
        ? html`<div class="tiles">
            ${repeat(
              shown,
              (s) => s.id,
              (s) => html`<button
                class="st ${pos.has(s.id) ? "on" : ""}"
                @mousedown=${(e: MouseEvent) => this.keepFocus(e)}
                @touchstart=${(e: TouchEvent) => this.touchStart(e)}
                @touchend=${(e: TouchEvent) => this.touchEnd(e, () => void this.pick(s))}
                @click=${() => this.pick(s)}
              >
                <span class="poster">${this.img(s, 300) ? html`<img src=${this.img(s, 300)!} alt="" loading="lazy" />` : html`<span class="ph">${s.title[0]}</span>`}</span>
                <span class="stt">${s.title}</span>
                ${pos.has(s.id) ? html`<span class="pos big">${pos.get(s.id)}</span>` : nothing}
              </button>`,
            )}
          </div>`
        : html`<div class="list">
            ${repeat(
              shown,
              (s) => s.id,
              (s) => html`<button
                class="row ${pos.has(s.id) ? "on" : ""}"
                @mousedown=${(e: MouseEvent) => this.keepFocus(e)}
                @touchstart=${(e: TouchEvent) => this.touchStart(e)}
                @touchend=${(e: TouchEvent) => this.touchEnd(e, () => void this.pick(s))}
                @click=${() => this.pick(s)}
              >
                <span class="num">${s.n}</span>
                ${this.img(s, 96) ? html`<img class="thumb" src=${this.img(s, 96)!} alt="" loading="lazy" />` : nothing}
                <span class="t">${s.title}</span>
                ${badge(s)}
              </button>`,
            )}
          </div>`}
    `;
  }

  private tray(list: { item: TodoItem; story: Story }[], playing: boolean) {
    return html`
      <div class="tray">
        <div class="trow">
          <div class="tinfo">
            <div class="a">${playing ? "Up next" : "Tonight"} · ${list.length ? `${list.length} ${list.length === 1 ? "story" : "stories"}` : "none yet"}</div>
            <div class="b">${list.length ? (playing ? "Added after the current story" : "In this order, then the speaker stops") : "Tap stories in the order they want"}</div>
          </div>
          ${list.length && !playing ? html`<button class="clear ${this._confirmClear ? "confirm" : ""}" @click=${() => this.clear()}>${this._confirmClear ? "Clear all?" : "Clear"}</button>` : nothing}
          ${playing
            ? html`<button class="play" @click=${() => ((this._adding = false), (this._q = ""), haptic("selection"))}>Done</button>`
            : html`<button class="play" ?disabled=${!list.length || this._busy} @click=${() => this.play()}><ha-icon icon="mdi:play"></ha-icon>Play</button>`}
        </div>
        <div class="tq">${this.queueRows(list)}</div>
      </div>
    `;
  }

  getCardSize() {
    return 10;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        --st-accent: var(--hc-indigo);
        --st-accent-soft: rgba(88, 86, 214, 0.14);
      }
      :host([dark]) {
        --st-accent-soft: rgba(94, 92, 230, 0.2);
      }
      .card {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      /* Without the tray, keep the last row clear of the iPhone's swipe-up strip. */
      .card.notray {
        padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 28px);
      }
      .hdr {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .htext {
        flex: 1;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font-size: 24px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .sub {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--hc-text-3);
      }
      .dot.on {
        background: var(--st-accent);
      }
      .seg {
        display: flex;
        padding: 2px;
        border-radius: 10px;
        background: var(--hc-fill);
      }
      .seg button {
        width: 38px;
        height: 30px;
        padding: 0;
        border-radius: 8px;
        display: grid;
        place-items: center;
        color: var(--hc-text-2);
      }
      .seg button.sel {
        background: var(--hc-tile-on);
        color: var(--hc-tile-on-text);
        box-shadow: var(--hc-shadow);
      }
      .seg ha-icon {
        --mdc-icon-size: 18px;
        display: flex;
        width: 18px;
        height: 18px;
      }
      .err {
        display: flex;
        gap: 6px;
        align-items: center;
        font-size: 13px;
        color: var(--hc-red);
      }
      .err ha-icon {
        --mdc-icon-size: 16px;
      }
      .loading {
        padding: 18px 4px;
        font-size: 14px;
        color: var(--hc-text-2);
        text-align: center;
      }
      /* search */
      .search {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 42px;
        padding: 0 12px;
        border-radius: 12px;
        background: var(--hc-fill);
        color: var(--hc-text-2);
      }
      .search ha-icon {
        --mdc-icon-size: 20px;
        display: flex;
      }
      .search input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: 0;
        background: none;
        font: inherit;
        font-size: 17px;
        color: var(--hc-text);
      }
      .search input::-webkit-search-cancel-button {
        display: none;
      }
      .clr {
        width: 32px;
        height: 32px;
        margin-right: -8px;
        display: grid;
        place-items: center;
        color: var(--hc-text-3);
      }
      .clr ha-icon {
        --mdc-icon-size: 20px;
        display: flex;
        width: 20px;
        height: 20px;
      }
      /* list view */
      .list {
        border-radius: 14px;
        overflow: hidden;
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
      }
      .row {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 54px;
        padding: 6px 12px;
        text-align: left;
        border-bottom: 1px solid var(--hc-sep);
        font-size: 17px;
      }
      .row:last-child {
        border-bottom: 0;
      }
      .row.on {
        background: var(--st-accent-soft);
      }
      .num {
        width: 22px;
        flex: none;
        font-size: 13px;
        color: var(--hc-text-3);
        font-variant-numeric: tabular-nums;
        text-align: right;
      }
      .thumb {
        width: 28px;
        height: 42px;
        flex: none;
        border-radius: 5px;
        object-fit: cover;
        background: var(--hc-fill);
      }
      .t {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .add,
      .pos {
        flex: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .add {
        border: 2px solid var(--hc-text-3);
        color: var(--hc-text-2);
      }
      .add ha-icon {
        --mdc-icon-size: 18px;
      }
      .pos {
        background: var(--st-accent);
        color: #fff;
        font-weight: 700;
        font-size: 15px;
      }
      /* tiles view */
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
        gap: 10px;
      }
      .st {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 6px;
        border-radius: 16px;
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
        text-align: left;
      }
      .st.on {
        background: var(--st-accent-soft);
        outline: 2.5px solid var(--st-accent);
      }
      .poster {
        display: block;
        aspect-ratio: 2 / 3;
        border-radius: 11px;
        overflow: hidden;
        background: var(--hc-fill);
      }
      .poster img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .ph {
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
        font-size: 34px;
        font-weight: 800;
        color: #fff;
        background: linear-gradient(135deg, var(--st-accent), var(--hc-purple));
      }
      .stt {
        font-size: 13px;
        font-weight: 600;
        line-height: 1.2;
        padding: 0 2px 2px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        min-height: 2.4em;
      }
      .pos.big {
        position: absolute;
        top: -4px;
        right: -4px;
        width: 30px;
        height: 30px;
        border: 3px solid var(--hc-sheet);
      }
      /* tonight tray */
      .tray {
        position: sticky;
        /* Reaches the bottom edge; the content stays clear of the swipe-up strip. */
        bottom: 0;
        z-index: 2;
        margin: 4px -4px 0;
        padding: 12px 12px calc(env(safe-area-inset-bottom, 0px) + 32px);
        border-radius: 20px 20px 0 0;
        background: var(--hc-sheet);
        box-shadow: 0 -1px 0 var(--hc-sep), 0 -8px 24px rgba(0, 0, 0, 0.12);
      }
      /* On a page of its own, two copies of the tray pushed down fill the dashboard's bottom
         padding at the end of the page, without making the page longer. */
      .card.page .tray {
        box-shadow:
          0 -1px 0 var(--hc-sep),
          0 -8px 24px rgba(0, 0, 0, 0.12),
          0 80px 0 var(--hc-sheet),
          0 160px 0 var(--hc-sheet);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .trow {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .tinfo {
        flex: 1;
        min-width: 0;
      }
      .tinfo .a {
        font-size: 17px;
        font-weight: 600;
      }
      .tinfo .b {
        font-size: 13px;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .play {
        height: 48px;
        padding: 0 22px;
        border-radius: 24px;
        background: var(--st-accent);
        color: #fff;
        font-size: 17px;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .play[disabled] {
        background: var(--hc-fill-2);
        color: var(--hc-text-3);
        cursor: default;
      }
      .clear {
        height: 36px;
        padding: 0 12px;
        border-radius: 18px;
        background: var(--hc-fill);
        font-size: 14px;
        font-weight: 600;
        color: var(--hc-text-2);
        transition: background 0.15s ease, color 0.15s ease;
      }
      .clear.confirm {
        background: var(--hc-red);
        color: #fff;
      }
      .tq {
        max-height: min(30vh, 220px);
        overflow-y: auto;
        overscroll-behavior: contain;
        margin: 0 -2px;
        padding: 0 2px;
      }
      .tq:empty {
        display: none;
      }
      .q {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .qrow {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 46px;
        padding: 4px 6px 4px 4px;
        border-radius: 12px;
        background: var(--hc-tile);
        font-size: 15px;
        transition: transform 0.12s ease;
      }
      .qrow.dragging {
        background: var(--hc-tile-on);
        color: var(--hc-tile-on-text);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
        transform: scale(1.02);
      }
      .handle {
        width: 34px;
        height: 38px;
        display: grid;
        place-items: center;
        color: var(--hc-text-3);
        touch-action: none;
        cursor: grab;
      }
      .qn {
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 50%;
        background: var(--st-accent);
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        display: grid;
        place-items: center;
      }
      .qart {
        width: 24px;
        height: 36px;
        border-radius: 4px;
        object-fit: cover;
      }
      .qt {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .x {
        width: 34px;
        height: 34px;
        display: grid;
        place-items: center;
        color: var(--hc-text-3);
      }
      .x ha-icon {
        --mdc-icon-size: 18px;
      }
      /* now playing */
      .np {
        position: relative;
        overflow: hidden;
        border-radius: 22px;
        padding: 16px;
        color: #fff;
        background: #2a2560;
      }
      .npbg {
        position: absolute;
        inset: -30px;
        background: var(--art, none) center / cover, linear-gradient(160deg, #5856d6, #1f1a4d);
        filter: blur(28px) saturate(1.3) brightness(0.55);
      }
      .np > *:not(.npbg) {
        position: relative;
      }
      .nprow {
        display: flex;
        gap: 14px;
        align-items: center;
      }
      .npart {
        width: 72px;
        height: 108px;
        flex: none;
        border-radius: 10px;
        object-fit: cover;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
      }
      .npart.ph {
        display: grid;
        place-items: center;
        font-size: 34px;
        font-weight: 800;
        background: linear-gradient(135deg, var(--st-accent), var(--hc-purple));
      }
      .nptext {
        min-width: 0;
      }
      .lbl {
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        opacity: 0.75;
      }
      .nt {
        font-size: 22px;
        font-weight: 700;
        margin: 4px 0 2px;
        line-height: 1.15;
      }
      .ns {
        font-size: 14px;
        opacity: 0.8;
      }
      .prog {
        height: 5px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.25);
        margin: 16px 0 6px;
        overflow: hidden;
      }
      .prog i {
        display: block;
        height: 100%;
        background: #fff;
        border-radius: 3px;
      }
      .times {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        opacity: 0.75;
        font-variant-numeric: tabular-nums;
        min-height: 15px;
      }
      .ctl {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 30px;
        margin-top: 8px;
      }
      .ctl button {
        width: 48px;
        height: 48px;
        display: grid;
        place-items: center;
        color: #fff;
      }
      .ctl button[disabled] {
        opacity: 0.35;
        cursor: default;
      }
      .ctl ha-icon {
        --mdc-icon-size: 32px;
      }
      .ctl .pp {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: #fff;
        color: #1c1c1e;
      }
      .vol {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 12px;
        opacity: 0.85;
      }
      .vol ha-icon {
        --mdc-icon-size: 18px;
      }
      .vol input {
        flex: 1;
        accent-color: #fff;
      }
      .sec {
        font-size: 13px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--hc-text-2);
        margin: 8px 4px 0;
      }
      .sec span {
        text-transform: none;
        letter-spacing: 0;
        font-weight: 500;
        color: var(--hc-text-3);
      }
      .addbtn {
        height: 46px;
        border-radius: 14px;
        border: 1.5px dashed var(--st-accent);
        color: var(--st-accent);
        font-weight: 600;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
      .end {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--hc-text-2);
        margin: 0 4px;
      }
      .end ha-icon {
        --mdc-icon-size: 16px;
      }
    `,
  ];
}
customElements.define("home-stories", HomeStories);
(window as any).customCards = (window as any).customCards ?? [];
(window as any).customCards.push({
  type: "home-stories",
  name: "Home: story time",
  description: "Bedtime stories from a Music Assistant album: pick tonight's in order, play, the speaker stops after the last",
});
