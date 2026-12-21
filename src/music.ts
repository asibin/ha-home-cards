import { css, html, nothing, type PropertyValues } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { floorName, floorOrder, HcCard } from "./base.ts";
import { entityPicture, haptic, type Hass } from "./ha.ts";
import {
  addCalls,
  blockers,
  canJoin,
  current,
  floorRooms,
  mediaType,
  normalizePlaylist,
  normalizeSpeaker,
  onlyHereCalls,
  percent,
  playCalls,
  removeCalls,
  roomsLabel,
  sessions,
  togglePick,
  type Call,
  type MusicConfig,
  type Playlist,
  type Session,
  type Speaker,
  type SpeakerConfig,
} from "./music-model.ts";
import { fold, rewriteImage, type BrowseChild } from "./stories-model.ts";
import { shared, tokens } from "./styles.ts";

const PICK_KEY = "home-music-rooms";
const PENDING_MS = 10000;

/**
 * Whole-house music. Rooms by floor: tap one to add it to the music or take it out,
 * "Only here" moves the music to that room alone, "Whole floor" adds a floor. With
 * nothing playing, pick rooms and tap a pinned playlist.
 */
class HomeMusic extends HcCard {
  static properties = {
    ...HcCard.properties,
    _playlists: { state: true },
    _picked: { state: true },
    _focus: { state: true },
    _pending: { state: true },
    _error: { state: true },
    _all: { state: true },
    _q: { state: true },
    _vol: { state: true },
  };
  declare _playlists?: Playlist[];
  declare _picked: string[];
  declare _focus?: string;
  declare _pending: Record<string, number>;
  declare _error?: string;
  declare _all: boolean;
  declare _q: string;
  declare _vol: Record<string, number>;
  private loading = false;
  private pendingTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    this._pending = {};
    this._all = false;
    this._q = "";
    this._vol = {};
    try {
      this._picked = JSON.parse(localStorage.getItem(PICK_KEY) ?? "[]");
    } catch {
      this._picked = [];
    }
  }

  private get cfg(): MusicConfig {
    return this._config as MusicConfig;
  }

  setConfig(config: Record<string, any>) {
    super.setConfig(config);
    if (!this._picked.length && config.default_room) this._picked = [config.default_room];
  }

  protected watched() {
    return this.hass ? this.speakers().map((s) => s.entity) : null;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this.pendingTimer);
  }

  protected willUpdate(changed: PropertyValues) {
    super.willUpdate(changed);
    const old = changed.get("hass") as Hass | undefined;
    if (old && Object.keys(this._pending).length) {
      // a room's pending mark goes as soon as it reports something new
      const left = Object.fromEntries(Object.entries(this._pending).filter(([id]) => old.states[id] === this.hass.states[id]));
      if (Object.keys(left).length !== Object.keys(this._pending).length) this._pending = left;
    }
  }

  protected updated(changed: PropertyValues) {
    super.updated?.(changed);
    if (changed.has("hass") && this.hass && !this._playlists && !this.loading) this.load();
  }

  private speakers(): Speaker[] {
    const hass = this.hass;
    const list: SpeakerConfig[] = this.cfg.speakers?.length
      ? this.cfg.speakers.map(normalizeSpeaker)
      : Object.values(hass.states)
          .filter((s) => s.entity_id.startsWith("media_player.") && s.attributes.mass_player_type === "player" && !hass.entities?.[s.entity_id]?.hidden)
          .map((s) => ({ entity: s.entity_id }));
    return list.map((c) => {
      const reg = hass.entities?.[c.entity];
      const area = reg?.area_id ?? (reg?.device_id ? hass.devices?.[reg.device_id]?.area_id : undefined);
      return {
        entity: c.entity,
        name: c.name ?? hass.states[c.entity]?.attributes.friendly_name ?? c.entity,
        floor: c.floor ?? (area ? hass.areas?.[area]?.floor_id ?? "" : ""),
        links: c.links,
        wholeFloor: c.whole_floor !== false,
      };
    });
  }

  private async load() {
    const first = this.speakers()[0];
    if (!first) return;
    this.loading = true;
    try {
      const r = await this.hass.callWS<{ children?: BrowseChild[] }>({
        type: "media_player/browse_media",
        entity_id: first.entity,
        media_content_id: "playlists",
        media_content_type: "music_assistant",
      });
      this._playlists = (r.children ?? [])
        .filter((c) => c.media_content_id)
        .map((c) => ({ uri: c.media_content_id, name: c.title, image: rewriteImage(c.thumbnail, this.cfg.image_rewrite) }));
    } catch (e: any) {
      this._error = `Can't load the playlists: ${e?.message ?? e}`;
      this._playlists = [];
    } finally {
      this.loading = false;
    }
  }

  private pinned(): Playlist[] {
    const byUri = new Map((this._playlists ?? []).map((p) => [p.uri, p]));
    return (this.cfg.playlists ?? []).map(normalizePlaylist).map((p) => {
      const found = byUri.get(p.uri);
      return { uri: p.uri, name: p.name ?? found?.name ?? p.uri, image: p.image ?? found?.image };
    });
  }

  // --- actions -------------------------------------------------------------------------

  private async run(calls: Call[], rooms: string[], what: string) {
    if (!calls.length) return;
    const now = Date.now();
    this._pending = { ...this._pending, ...Object.fromEntries(rooms.map((r) => [r, now])) };
    clearTimeout(this.pendingTimer);
    this.pendingTimer = setTimeout(() => (this._pending = {}), PENDING_MS);
    this._error = undefined;
    try {
      for (const c of calls) await this.hass.callService(c.domain, c.service, c.data ?? {}, c.target);
    } catch (e: any) {
      haptic("failure");
      this._error = `Couldn't ${what}: ${e?.message ?? e}`;
      const left = { ...this._pending };
      for (const r of rooms) delete left[r];
      this._pending = left;
    }
  }

  private toggleRoom(s: Speaker, session: Session | undefined, all: Speaker[]) {
    if (!session) {
      haptic("selection");
      this.pick(togglePick(this._picked, s, all));
      return;
    }
    const byId = new Map(all.map((x) => [x.entity, x]));
    if (session.members.includes(s.entity)) {
      haptic("selection");
      void this.run(removeCalls(session, s.entity), [s.entity], `take ${s.name} out`);
      return;
    }
    if (!canJoin(s, session.members.map((m) => byId.get(m)!).filter(Boolean))) {
      haptic("failure");
      return;
    }
    haptic("selection");
    this._focus = session.leader;
    void this.run(addCalls(session, [s.entity]), [s.entity], `add ${s.name}`);
  }

  private onlyHere(e: Event, s: Speaker, session: Session) {
    e.stopPropagation();
    haptic("success");
    this._focus = s.entity;
    void this.run(onlyHereCalls(session, s.entity), [...session.members, s.entity], `move the music to ${s.name}`);
  }

  private wholeFloor(floorSpeakers: Speaker[], session: Session | undefined, all: Speaker[]) {
    haptic("selection");
    const byId = new Map(all.map((x) => [x.entity, x]));
    if (!session) {
      const picked = this._picked.map((p) => byId.get(p)).filter((x): x is Speaker => !!x);
      this.pick([...this._picked, ...floorRooms(floorSpeakers, picked).map((s) => s.entity)]);
      return;
    }
    const group = session.members.map((m) => byId.get(m)).filter((x): x is Speaker => !!x);
    const add = floorRooms(floorSpeakers, group).map((s) => s.entity);
    void this.run(addCalls(session, add), add, "add the floor");
  }

  private pick(rooms: string[]) {
    this._picked = rooms;
    localStorage.setItem(PICK_KEY, JSON.stringify(rooms));
  }

  private play(p: Playlist, session: Session | undefined, all: Speaker[]) {
    haptic("success");
    const shuffle = this.cfg.shuffle !== false;
    if (session) {
      void this.run(playCalls([session.leader, ...session.members.filter((m) => m !== session.leader)], p.uri, shuffle, session.members), session.members, `play ${p.name}`);
      return;
    }
    const known = new Set(all.map((s) => s.entity));
    const rooms = this._picked.filter((r) => known.has(r));
    if (!rooms.length) {
      this._error = "Pick a room first";
      haptic("failure");
      return;
    }
    this._focus = rooms[0];
    this._all = false;
    void this.run(playCalls(rooms, p.uri, shuffle), rooms, `play ${p.name}`);
  }

  private media(session: Session, service: string) {
    haptic("light");
    void this.run([{ domain: "media_player", service, target: { entity_id: session.leader } }], [], "control the music");
  }

  private volume(e: Event, s: Speaker) {
    const v = Number((e.target as HTMLInputElement).value);
    this._vol = { ...this._vol, [s.entity]: v };
    if (e.type !== "change") return;
    void this.run([{ domain: "media_player", service: "volume_set", data: { volume_level: v / 100 }, target: { entity_id: s.entity } }], [], "set the volume").then(() => {
      const { [s.entity]: _, ...rest } = this._vol;
      setTimeout(() => (this._vol = rest), 1500);
    });
  }

  // --- render --------------------------------------------------------------------------

  render() {
    if (!this.hass) return nothing;
    const all = this.speakers();
    const ids = all.map((s) => s.entity);
    const list = sessions(this.hass.states, ids);
    const session = current(list, this._focus);
    const active = list.filter((s) => s.state !== "idle");
    const byId = new Map(all.map((s) => [s.entity, s]));
    const names = (rs: string[]) => rs.map((r) => byId.get(r)?.name ?? r);
    const picked = this._picked.filter((r) => byId.has(r));
    return html`
      <div class="card ${this._config.full_page ? "page" : ""}">
        <div class="hdr">
          <h2>${this.cfg.title ?? "Music"}</h2>
          <div class="hsub">
            <span class="dot ${session?.state === "playing" ? "on" : ""}"></span>
            ${session ? `${roomsLabel(names(session.members))}${session.state === "paused" ? " · paused" : ""}` : "Nothing playing · pick rooms, then a playlist"}
          </div>
        </div>
        ${this._error ? html`<div class="err"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._error}</div>` : nothing}
        ${active.length > 1
          ? html`<div class="sessions">
              ${active.map(
                (s) => html`<button class="chip ${s.leader === session?.leader ? "sel" : ""}" @click=${() => ((this._focus = s.leader), haptic("selection"))}>
                  <span class="dot ${s.state === "playing" ? "on" : ""}"></span>${roomsLabel(names(s.members))}
                </button>`,
              )}
            </div>`
          : nothing}
        ${session ? this.nowPlaying(session) : nothing}
        ${this.floors(all, session, list, picked)}
        ${session
          ? html`<div class="step">Playlists <span>${`plays in ${roomsLabel(names(session.members))}`}</span></div>`
          : html`<div class="step">Playlists <span>${picked.length ? `tap to play in ${roomsLabel(names(picked))}` : "pick a room first"}</span></div>`}
        ${this.playlists(session, all)}
      </div>
    `;
  }

  private nowPlaying(s: Session) {
    const st = this.hass.states[s.leader];
    const art = entityPicture(this.hass, st);
    const playing = s.state === "playing";
    return html`
      <div class="np">
        ${art ? html`<div class="npbg" style="background-image:url('${art}')"></div>` : nothing}
        ${art ? html`<img class="npart" src=${art} alt="" />` : html`<div class="npart ph"><ha-icon icon="mdi:music"></ha-icon></div>`}
        <div class="nptext">
          <div class="nt">${s.title ?? "—"}</div>
          ${s.artist ? html`<div class="ns">${s.artist}</div>` : nothing}
          ${s.album && s.album !== s.title ? html`<div class="ns dim">${s.album}</div>` : nothing}
        </div>
        <div class="ctl">
          <button @click=${() => this.media(s, "media_previous_track")} aria-label="Previous"><ha-icon icon="mdi:skip-previous"></ha-icon></button>
          <button class="pp" @click=${() => this.media(s, "media_play_pause")} aria-label=${playing ? "Pause" : "Play"}>
            <ha-icon .icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon>
          </button>
          <button @click=${() => this.media(s, "media_next_track")} aria-label="Next"><ha-icon icon="mdi:skip-next"></ha-icon></button>
        </div>
      </div>
    `;
  }

  private floors(all: Speaker[], session: Session | undefined, list: Session[], picked: string[]) {
    const order = floorOrder(this.hass, this.home);
    const floors = [...new Set(all.map((s) => s.floor))].sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    const byId = new Map(all.map((s) => [s.entity, s]));
    const group = (session ? session.members : picked).map((m) => byId.get(m)).filter((x): x is Speaker => !!x);
    return floors.map((f) => {
      const here = all.filter((s) => s.floor === f);
      const more = floorRooms(here, group).length > 0;
      return html`
        <div class="floor">
          <span>${floors.length > 1 || f ? floorName(this.hass, this.home, f) : "Rooms"}</span>
          ${more ? html`<button class="link" @click=${() => this.wholeFloor(here, session, all)}>Whole floor</button>` : nothing}
        </div>
        <div class="rooms">${repeat(here, (s) => s.entity, (s) => this.room(s, session, list, group, all))}</div>
      `;
    });
  }

  private room(s: Speaker, session: Session | undefined, list: Session[], group: Speaker[], all: Speaker[]) {
    const st = this.hass.states[s.entity];
    const offline = !st || st.state === "unavailable";
    const inGroup = group.some((g) => g.entity === s.entity);
    const ok = inGroup || canJoin(s, group);
    const block = ok ? [] : blockers(s, group);
    const elsewhere = list.find((x) => x.state !== "idle" && x !== session && x.members.includes(s.entity));
    const vol = this._vol[s.entity] ?? percent(st?.attributes.volume_level);
    const pending = !!this._pending[s.entity];
    let sub: string;
    if (offline) sub = "Offline";
    else if (session && inGroup) sub = `${session.state === "playing" ? "Playing" : "Paused"}${vol !== undefined ? ` · ${vol}%` : ""}`;
    else if (!session && inGroup) sub = "Selected";
    else if (!ok) sub = block.length ? `Can't join ${block.map((b) => b.name).join(", ")}` : "Can't join this group";
    else if (elsewhere) sub = `Playing ${elsewhere.title ?? "something else"}`;
    else sub = "Off";
    const onlyHere = session && !offline && !(inGroup && session.members.length === 1);
    return html`
      <div
        class="room ${inGroup ? "on" : ""} ${ok ? "" : "dim"} ${offline ? "off" : ""} ${pending ? "pending" : ""}"
        role="button"
        tabindex="0"
        aria-pressed=${inGroup ? "true" : "false"}
        @click=${() => !offline && this.toggleRoom(s, session, all)}
        @keydown=${(e: KeyboardEvent) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), !offline && this.toggleRoom(s, session, all))}
      >
        <div class="rtop">
          <div class="rtext">
            <div class="rname">${s.name}${s.wholeFloor ? nothing : html`<ha-icon class="moon" icon="mdi:weather-night" title="Not in “Whole floor”"></ha-icon>`}</div>
            <div class="rsub">${sub}</div>
          </div>
          ${offline || !ok ? nothing : html`<span class="mark">${pending ? html`<span class="spin"></span>` : html`<ha-icon .icon=${inGroup ? "mdi:check" : "mdi:plus"}></ha-icon>`}</span>`}
        </div>
        ${session && inGroup
          ? html`<input
              class="vol"
              type="range"
              min="0"
              max="100"
              .value=${String(vol ?? 0)}
              style="--v:${vol ?? 0}%"
              aria-label="${s.name} volume"
              @click=${(e: Event) => e.stopPropagation()}
              @pointerdown=${(e: Event) => e.stopPropagation()}
              @input=${(e: Event) => this.volume(e, s)}
              @change=${(e: Event) => this.volume(e, s)}
            />`
          : nothing}
        ${onlyHere ? html`<button class="only ${inGroup ? "small" : ""}" @click=${(e: Event) => this.onlyHere(e, s, session!)}>Only here</button>` : nothing}
      </div>
    `;
  }

  private playlists(session: Session | undefined, all: Speaker[]) {
    if (!this._playlists) return html`<div class="loading">Loading playlists…</div>`;
    const pinned = this.pinned();
    const img = (p: Playlist) => rewriteImage(p.image, this.cfg.image_rewrite, 256);
    const cover = (p: Playlist) =>
      img(p)
        ? html`<img src=${img(p)!} alt="" loading="lazy" />`
        : mediaType(p.uri) === "radio"
          ? html`<ha-icon class="ph" icon="mdi:radio"></ha-icon>`
          : html`<span class="ph">${p.name.slice(0, 2)}</span>`;
    const q = fold(this._q);
    const rest = this._all ? this._playlists.filter((p) => !q || fold(p.name).includes(q)) : [];
    return html`
      ${pinned.length
        ? html`<div class="pls ${session ? "row" : "grid"}">
            ${pinned.map(
              (p) => html`<button class="pl" @click=${() => this.play(p, session, all)}>
                <span class="cover">${cover(p)}</span>
                <span class="pn">${p.name}</span>
              </button>`,
            )}
          </div>`
        : nothing}
      <button class="allbtn" @click=${() => ((this._all = !this._all), (this._q = ""), haptic("selection"))}>
        <ha-icon .icon=${this._all ? "mdi:chevron-up" : "mdi:playlist-music"}></ha-icon>${this._all ? "Hide all playlists" : `All playlists (${this._playlists.length})`}
      </button>
      ${this._all
        ? html`<label class="search">
              <ha-icon icon="mdi:magnify"></ha-icon>
              <input type="search" placeholder="Search playlists" .value=${this._q} @input=${(e: Event) => (this._q = (e.target as HTMLInputElement).value)} autocomplete="off" enterkeyhint="search" />
            </label>
            <div class="list">
              ${repeat(
                rest,
                (p) => p.uri,
                (p) => html`<button class="lrow" @click=${() => this.play(p, session, all)}>
                  <span class="lcover">${img(p) ? html`<img src=${rewriteImage(p.image, this.cfg.image_rewrite, 80)!} alt="" loading="lazy" />` : nothing}</span>
                  <span class="lt">${p.name}</span>
                  <ha-icon icon="mdi:play-circle"></ha-icon>
                </button>`,
              )}
              ${rest.length ? nothing : html`<div class="loading">No playlist matches “${this._q}”</div>`}
            </div>`
        : nothing}
    `;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        --mu-accent: var(--hc-orange);
        --mu-soft: rgba(255, 149, 0, 0.14);
        /* orange text that stays readable on a light tile */
        --mu-ink: #b35900;
      }
      :host([dark]) {
        --mu-soft: rgba(255, 159, 10, 0.2);
        --mu-ink: var(--hc-orange);
      }
      .card {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .card.page {
        padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 28px);
      }
      h2 {
        margin: 0;
        font-size: 24px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .hsub {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .dot {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--hc-text-3);
      }
      .dot.on {
        background: var(--hc-green);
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
        padding: 14px 4px;
        font-size: 14px;
        color: var(--hc-text-2);
        text-align: center;
      }
      .sessions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .chip.sel {
        background: var(--hc-tile-on);
        color: var(--hc-tile-on-text);
      }
      /* now playing */
      .np {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: var(--hc-radius);
        background: var(--mu-soft);
        overflow: hidden;
      }
      .npbg {
        position: absolute;
        inset: -20px;
        background-size: cover;
        background-position: center;
        filter: blur(30px) saturate(140%);
        opacity: 0.45;
      }
      .np > :not(.npbg) {
        position: relative;
      }
      .npart {
        flex: none;
        width: 64px;
        height: 64px;
        border-radius: 10px;
        object-fit: cover;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      }
      .npart.ph {
        display: grid;
        place-items: center;
        background: var(--hc-fill-2);
        color: var(--hc-text-2);
      }
      .nptext {
        flex: 1;
        min-width: 0;
      }
      .nt {
        font-size: 16px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .ns {
        font-size: 13px;
        color: var(--hc-text-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .ns.dim {
        color: var(--hc-text-3);
      }
      .ctl {
        flex: none;
        display: flex;
        align-items: center;
        gap: 2px;
      }
      .ctl button {
        width: 36px;
        height: 44px;
        display: grid;
        place-items: center;
      }
      .ctl ha-icon {
        --mdc-icon-size: 26px;
        display: flex;
      }
      .ctl .pp {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: var(--hc-text);
        color: var(--hc-sheet);
      }
      /* floors and rooms */
      .floor,
      .step {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin: 8px 4px -2px;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--hc-text-2);
      }
      .step span {
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0;
        text-transform: none;
        color: var(--hc-text-3);
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        margin-left: 12px;
      }
      .link {
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0;
        text-transform: none;
        color: var(--mu-ink);
        padding: 4px 0 4px 12px;
      }
      .rooms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: var(--hc-gap);
      }
      .room {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-height: 64px;
        padding: 12px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        -webkit-tap-highlight-color: transparent;
        outline-offset: 2px;
        transition: background 0.2s, transform 0.12s ease-out, box-shadow 0.2s;
      }
      .room:active {
        transform: scale(0.98);
      }
      .room.on {
        background: var(--mu-soft);
        box-shadow: inset 0 0 0 2px var(--mu-accent);
      }
      .room.dim .rtext,
      .room.off .rtext {
        opacity: 0.45;
      }
      .room.dim,
      .room.off {
        cursor: default;
      }
      .room.dim:active,
      .room.off:active {
        transform: none;
      }
      .rtop {
        display: flex;
        align-items: flex-start;
        gap: 8px;
      }
      .rtext {
        flex: 1;
        min-width: 0;
      }
      .rname {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 15px;
        font-weight: 650;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .moon {
        --mdc-icon-size: 15px;
        color: var(--hc-yellow);
      }
      .rsub {
        font-size: 13px;
        color: var(--hc-text-2);
        margin-top: 1px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .room.on .rsub {
        color: var(--mu-ink);
      }
      .mark {
        flex: none;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        box-shadow: inset 0 0 0 1.5px var(--hc-text-3);
        color: var(--hc-text-2);
      }
      .mark ha-icon {
        --mdc-icon-size: 16px;
        display: flex;
      }
      .room.on .mark {
        background: var(--mu-accent);
        box-shadow: none;
        color: #1c1c1e;
      }
      .spin {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 2px solid currentColor;
        border-right-color: transparent;
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      .only {
        align-self: flex-start;
        margin-top: auto;
        padding: 6px 12px;
        border-radius: 14px;
        background: var(--mu-soft);
        color: var(--mu-ink);
        font-size: 14px;
        font-weight: 600;
      }
      .only.small {
        padding: 2px 0;
        background: none;
        font-size: 13px;
      }
      /* thin volume bar that is also a slider */
      .vol {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 22px;
        margin: auto 0 0;
        background: transparent;
        cursor: pointer;
        touch-action: pan-y;
      }
      .vol::-webkit-slider-runnable-track {
        height: 6px;
        border-radius: 3px;
        background: linear-gradient(90deg, var(--hc-text) var(--v), var(--hc-fill-2) var(--v));
      }
      .vol::-moz-range-track {
        height: 6px;
        border-radius: 3px;
        background: linear-gradient(90deg, var(--hc-text) var(--v), var(--hc-fill-2) var(--v));
      }
      .vol::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 18px;
        height: 18px;
        margin-top: -6px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      }
      .vol::-moz-range-thumb {
        width: 18px;
        height: 18px;
        border: 0;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      }
      /* playlists */
      .pls.row {
        display: flex;
        gap: 10px;
        overflow-x: auto;
        scrollbar-width: none;
        margin: 0 -16px;
        padding: 0 16px 2px;
      }
      .pls.row::-webkit-scrollbar {
        display: none;
      }
      .pls.row .pl {
        flex: none;
        width: 112px;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
      }
      .pls.row .cover {
        width: 112px;
        height: 112px;
        border-radius: 12px;
      }
      .pls.row .pn {
        width: 100%;
        font-size: 13px;
        -webkit-line-clamp: 2;
      }
      .pls.grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: var(--hc-gap);
      }
      .pl {
        display: flex;
        align-items: center;
        gap: 10px;
        text-align: left;
        transition: transform 0.12s;
      }
      .pl:active {
        transform: scale(0.97);
      }
      .pls.grid .pl {
        padding: 8px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
      }
      .cover {
        flex: none;
        width: 52px;
        height: 52px;
        border-radius: 10px;
        overflow: hidden;
        background: var(--hc-fill-2);
        display: grid;
        place-items: center;
      }
      .cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      ha-icon.ph {
        --mdc-icon-size: 44px;
      }
      .pls.grid ha-icon.ph {
        --mdc-icon-size: 26px;
      }
      .ph {
        font-size: 18px;
        font-weight: 700;
        color: var(--hc-text-2);
      }
      .pn {
        font-size: 14px;
        font-weight: 600;
        line-height: 1.25;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
      }
      .allbtn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 40px;
        border-radius: 12px;
        background: var(--hc-fill);
        font-size: 15px;
        font-weight: 600;
        color: var(--hc-text-2);
      }
      .allbtn ha-icon {
        --mdc-icon-size: 20px;
        display: flex;
      }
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
      .list {
        border-radius: 14px;
        overflow: hidden;
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
      }
      .lrow {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 54px;
        padding: 6px 12px;
        text-align: left;
        border-bottom: 0.5px solid var(--hc-sep);
      }
      .lrow:last-child {
        border-bottom: 0;
      }
      .lcover {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 6px;
        overflow: hidden;
        background: var(--hc-fill-2);
      }
      .lcover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .lt {
        flex: 1;
        min-width: 0;
        font-size: 15px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lrow ha-icon {
        color: var(--mu-accent);
        --mdc-icon-size: 26px;
      }
    `,
  ];
}

customElements.define("home-music", HomeMusic);
(window as any).customCards = (window as any).customCards ?? [];
(window as any).customCards.push({
  type: "home-music",
  name: "Home: music",
  description: "Whole-house music with Music Assistant: add rooms, move the music to one room, start a pinned playlist",
});
