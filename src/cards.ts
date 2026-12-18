import { css, html, nothing, type PropertyValues } from "lit";
import { floorName, floorOrder, HcCard } from "./base.ts";
import { climateLabel } from "./controls.ts";
import { entityPicture, formatTime, haptic, isAvailable, moreInfo, numeric, runAction, WEATHER_ICONS, WEATHER_TEXT, formatState, type ActionConfig } from "./ha.ts";
import { evaluateAlerts, greeting, groupByFloor, list, normalizeRoom, roomLine, roomStatus, summarize, untilText, type Alert, type RoomConfig } from "./model.ts";
import { sheets } from "./sheet.ts";
import { shared, tokens } from "./styles.ts";
import { cardSheet, climateSheet, entityListSheet, lightsSheet, mediaSheet, openingsSheet, roomSheet, roomWatched } from "./views.ts";

const sheetFor = (r: RoomConfig) => sheets.open(roomSheet(r));

// ============================================================ header

interface Forecast {
  datetime: string;
  condition?: string;
  temperature?: number;
  templow?: number;
  precipitation_probability?: number;
}

interface CalEvent {
  summary: string;
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
  calendar: string;
}

const CAL_COLORS = ["var(--hc-blue)", "var(--hc-orange)", "var(--hc-green)", "var(--hc-purple)", "var(--hc-teal)"];

class HomeHeader extends HcCard {
  static properties = { ...HcCard.properties, _daily: { state: true }, _hourly: { state: true }, _events: { state: true }, _now: { state: true } };
  declare _daily?: Forecast[];
  declare _hourly?: Forecast[];
  declare _events?: CalEvent[];
  declare _now: Date;
  private unsubs: Promise<() => void>[] = [];
  private clock?: ReturnType<typeof setInterval>;
  private lastFetch = 0;

  constructor() {
    super();
    this._now = new Date();
  }

  protected watched() {
    return [this.home.weather ?? "", ...(this.home.people ?? []), ...(this.home.todos ?? []), ...(this.home.calendars ?? [])];
  }

  connectedCallback() {
    super.connectedCallback();
    this.clock = setInterval(() => {
      this._now = new Date();
      if (Date.now() - this.lastFetch > 15 * 60_000) this.fetchEvents();
    }, 60_000);
    if (this.hass) this.subscribe();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.clock);
    this.unsubs.forEach((u) => u.then((f) => f()).catch(() => {}));
    this.unsubs = [];
  }

  protected updated(changed: PropertyValues) {
    if (changed.has("hass") && !changed.get("hass") && this.isConnected) this.subscribe();
  }

  private subscribe() {
    if (this.unsubs.length || !this.hass) return;
    const w = this.home.weather;
    if (w) {
      for (const type of ["daily", "hourly"] as const) {
        this.unsubs.push(
          this.hass.connection.subscribeMessage<{ forecast: Forecast[] }>(
            (m) => {
              if (type === "daily") this._daily = m.forecast;
              else this._hourly = m.forecast;
            },
            { type: "weather/subscribe_forecast", forecast_type: type, entity_id: w },
          ),
        );
      }
    }
    this.fetchEvents();
  }

  private async fetchEvents() {
    const cals = this.home.calendars ?? [];
    if (!cals.length || !this.hass) return;
    this.lastFetch = Date.now();
    const start = new Date();
    const end = new Date(start.getTime() + 7 * 86_400_000);
    const res = await Promise.all(
      cals.map((c) =>
        this.hass
          .callApi<CalEvent[]>("GET", `calendars/${c}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`)
          .then((evs) => evs.map((e) => ({ ...e, calendar: c })))
          .catch(() => [] as CalEvent[]),
      ),
    );
    const when = (e: CalEvent) => new Date(e.start.dateTime ?? `${e.start.date}T00:00:00`).getTime();
    this._events = res.flat().sort((a, b) => when(a) - when(b));
  }

  private eventWhen(e: CalEvent): string {
    const lang = this.hass.locale.language;
    const start = new Date(e.start.dateTime ?? `${e.start.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const day = Math.floor((new Date(start).setHours(0, 0, 0, 0) - today.getTime()) / 86_400_000);
    const dayText = day <= 0 ? "Today" : day === 1 ? "Tomorrow" : start.toLocaleDateString(lang, { weekday: "long" });
    return e.start.dateTime ? `${dayText}, ${formatTime(this.hass, start)}` : dayText;
  }

  private renderWeather() {
    const s = this.home.weather ? this.hass.states[this.home.weather] : undefined;
    if (!isAvailable(s)) return nothing;
    const today = this._daily?.[0];
    const unit = s.attributes.temperature_unit ?? "°";
    const hours = (this._hourly ?? []).filter((f) => new Date(f.datetime) > new Date(Date.now() - 3_600_000)).slice(0, 8);
    return html`
      <button class="weather block" @click=${() => moreInfo(this.home.weather!)}>
        <div class="w-now">
          <ha-icon class="w-icon" .icon=${WEATHER_ICONS[s.state] ?? "mdi:weather-partly-cloudy"}></ha-icon>
          <div class="w-temp">${Math.round(s.attributes.temperature)}°</div>
          <div class="w-text">
            <div class="name">${WEATHER_TEXT[s.state] ?? s.state}</div>
            <div class="sub">
              ${today?.temperature !== undefined ? html`H ${Math.round(today.temperature)}° · L ${Math.round(today.templow ?? today.temperature)}°` : unit}
            </div>
          </div>
        </div>
        ${hours.length
          ? html`<div class="hours">
              ${hours.map(
                (f, i) => html`<div class="hour">
                  <span class="h-t">${i === 0 ? "Now" : new Date(f.datetime).toLocaleTimeString(this.hass.locale.language, { hour: "numeric", hour12: undefined })}</span>
                  <ha-icon .icon=${WEATHER_ICONS[f.condition ?? ""] ?? "mdi:weather-cloudy"}></ha-icon>
                  <span class="h-v">${Math.round(f.temperature ?? 0)}°</span>
                </div>`,
              )}
            </div>`
          : nothing}
      </button>
    `;
  }

  private renderPeople() {
    const people = (this.home.people ?? []).map((id) => this.hass.states[id]).filter(Boolean);
    if (!people.length) return nothing;
    return html`<div class="people">
      ${people.map((p) => {
        const home = p.state === "home";
        const pic = entityPicture(this.hass, p);
        const where = home ? "Home" : p.state === "not_home" ? "Away" : formatState(this.hass, p);
        return html`<button class="person ${home ? "home" : ""}" @click=${() => moreInfo(p.entity_id)} aria-label="${p.attributes.friendly_name}: ${where}">
          <span class="avatar">${pic ? html`<img src=${pic} alt="" />` : html`<ha-icon icon="mdi:account"></ha-icon>`}</span>
          <span class="p-text"><span class="p-name">${p.attributes.friendly_name}</span><span class="p-where">${where}</span></span>
        </button>`;
      })}
    </div>`;
  }

  private renderAgenda() {
    const cals = this.home.calendars ?? [];
    const todos = (this.home.todos ?? []).map((id) => this.hass.states[id]).filter(Boolean);
    const now = Date.now();
    const events = (this._events ?? []).filter((e) => new Date(e.end.dateTime ?? `${e.end.date}T00:00:00`).getTime() > now).slice(0, 3);
    if (!cals.length && !todos.length) return nothing;
    return html`<div class="agenda block">
      ${cals.length
        ? events.length
          ? html`<div class="events">
              ${events.map(
                (e) => html`<a class="event" href="/calendar" style="--c:${CAL_COLORS[cals.indexOf(e.calendar) % CAL_COLORS.length]}">
                  <span class="bar"></span>
                  <span class="e-text"><span class="name">${e.summary}</span><span class="sub">${this.eventWhen(e)}</span></span>
                </a>`,
              )}
            </div>`
          : html`<div class="sub no-events">${this._events ? "Nothing on the calendar this week" : ""}</div>`
        : nothing}
      ${todos.length
        ? html`<div class="todos">
            ${todos.map((t) => {
              const n = Number(t.state) || 0;
              const label = String(t.attributes.friendly_name ?? t.entity_id).replace(/\s*[☀-⟿️]+\s*$/u, "");
              return html`<button
                class="chip ${n ? "has" : ""}"
                @click=${() => sheets.open(cardSheet(`todo:${t.entity_id}`, label, "mdi:format-list-checks", [{ type: "todo-list", entity: t.entity_id, hide_completed: false }]))}
              >
                <ha-icon icon="mdi:format-list-checks"></ha-icon>${label}<span class="count">${n}</span>
              </button>`;
            })}
          </div>`
        : nothing}
    </div>`;
  }

  render() {
    if (!this.hass) return nothing;
    const name = this.hass.user?.name?.split(" ")[0];
    const date = this._now.toLocaleDateString(this.hass.locale.language, { weekday: "long", day: "numeric", month: "long" });
    return html`<div class="wrap">
      <div class="hello block">
        <div class="date">${date}</div>
        <h1>${greeting(this._now)}${name ? html`, ${name}` : nothing}</h1>
        ${this.renderPeople()}
      </div>
      ${this.renderWeather()} ${this.renderAgenda()}
    </div>`;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      .wrap {
        display: grid;
        gap: 14px;
        grid-template-columns: 1fr;
      }
      @container (min-width: 760px) {
        .wrap {
          grid-template-columns: 1.15fr 1fr 1fr;
          align-items: stretch;
        }
        .hello {
          padding-top: 4px;
        }
      }
      .block {
        min-width: 0;
      }
      .date {
        font-size: 13px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--hc-text-2);
      }
      h1 {
        margin: 2px 0 12px;
        font-size: 30px;
        line-height: 1.1;
        font-weight: 800;
        letter-spacing: -0.02em;
      }
      .people {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .person {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 12px 4px 4px;
        border-radius: 24px;
        background: var(--hc-tile);
      }
      .avatar {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        overflow: hidden;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        box-shadow: 0 0 0 2px var(--hc-text-3);
        filter: grayscale(0.7);
        opacity: 0.8;
      }
      .person.home .avatar {
        box-shadow: 0 0 0 2px var(--hc-green);
        filter: none;
        opacity: 1;
      }
      .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .p-text {
        display: flex;
        flex-direction: column;
        text-align: left;
      }
      .p-name {
        font-size: 14px;
        font-weight: 600;
      }
      .p-where {
        font-size: 12px;
        color: var(--hc-text-2);
        font-weight: 500;
      }
      .weather {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px 14px;
        border-radius: var(--hc-radius);
        background: linear-gradient(160deg, color-mix(in srgb, var(--hc-blue) 28%, var(--hc-tile)), var(--hc-tile));
        text-align: left;
      }
      .w-now {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .w-icon {
        --mdc-icon-size: 34px;
        color: var(--hc-yellow);
      }
      .w-temp {
        font-size: 34px;
        font-weight: 300;
        letter-spacing: -0.02em;
      }
      .w-text {
        min-width: 0;
      }
      .hours {
        display: flex;
        justify-content: space-between;
        gap: 4px;
        overflow: hidden;
      }
      .hour {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        min-width: 32px;
        font-size: 12px;
        font-weight: 600;
      }
      .hour ha-icon {
        --mdc-icon-size: 18px;
        color: var(--hc-text-2);
      }
      .h-t {
        color: var(--hc-text-2);
      }
      .agenda {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .events {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px 12px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
      }
      .event {
        display: flex;
        gap: 10px;
        align-items: stretch;
        color: inherit;
        text-decoration: none;
        min-width: 0;
      }
      .bar {
        width: 4px;
        border-radius: 2px;
        background: var(--c);
        flex: none;
      }
      .e-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .no-events {
        padding: 4px 2px;
      }
      .todos {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        margin: 0 -8px;
        padding: 0 8px;
      }
      .todos::-webkit-scrollbar {
        display: none;
      }
      .todos .chip {
        flex: none;
      }
      @container (min-width: 760px) {
        .todos {
          flex-direction: column;
          gap: 0;
          margin: 0;
          padding: 4px 0;
          border-radius: var(--hc-radius);
          background: var(--hc-tile);
          overflow: visible;
        }
        .todos .chip {
          background: none;
          border-radius: 0;
          height: 36px;
          padding: 0 12px;
          justify-content: flex-start;
        }
        .todos .chip + .chip {
          box-shadow: inset 0 0.5px 0 var(--hc-sep);
        }
        .todos .count {
          margin-left: auto;
        }
      }
      .count {
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        border-radius: 10px;
        background: var(--hc-fill);
        font-size: 12px;
        display: grid;
        place-items: center;
      }
      .chip.has .count {
        background: var(--hc-orange);
        color: #fff;
      }
    `,
  ];
}
customElements.define("home-header", HomeHeader);

// ============================================================ summary chips

class HomeSummary extends HcCard {
  protected watched() {
    const ids = this.rooms().flatMap(roomWatched);
    if (this.home.power) ids.push(this.home.power);
    return ids;
  }

  render() {
    if (!this.hass) return nothing;
    const rooms = this.rooms();
    const s = summarize(this.hass.states, rooms);
    const temp =
      s.tempMin === undefined ? "–" : Math.round(s.tempMin) === Math.round(s.tempMax!) ? `${Math.round(s.tempMin)}°` : `${Math.round(s.tempMin)}–${Math.round(s.tempMax!)}°`;
    const power = numeric(this.home.power ? this.hass.states[this.home.power] : undefined);
    const chips = [
      {
        key: "climate",
        icon: "mdi:thermometer",
        color: "var(--hc-teal)",
        title: "Climate",
        value: s.climateOn.length ? `${temp} · ${climateLabel(this.hass.states[s.climateOn[0]])}` : temp,
        active: s.climateOn.length > 0,
        open: () => sheets.open(climateSheet(rooms, sheetFor, this.home.plan)),
      },
      {
        key: "lights",
        icon: s.lightsOnCount ? "mdi:lightbulb-on" : "mdi:lightbulb-outline",
        color: "var(--hc-yellow)",
        title: "Lights",
        value: s.lightsOnCount ? `${s.lightsOnCount} on` : "Off",
        active: s.lightsOnCount > 0,
        open: () => sheets.open(lightsSheet(rooms)),
      },
      {
        key: "openings",
        icon: s.open.length ? "mdi:window-open-variant" : "mdi:window-closed-variant",
        color: "var(--hc-orange)",
        title: "Doors & windows",
        value: s.open.length ? `${s.open.length} open` : "Closed",
        active: s.open.length > 0,
        open: () => sheets.open(openingsSheet(rooms)),
      },
      {
        key: "media",
        icon: "mdi:play-circle",
        color: "var(--hc-purple)",
        title: "Media",
        value: s.playing.length ? `${s.playing.length} playing` : s.media.length ? `${s.media.length} on` : "Off",
        active: s.media.length > 0,
        open: () => sheets.open(mediaSheet(rooms)),
      },
      ...(power !== undefined
        ? [
            {
              key: "power",
              icon: "mdi:flash",
              color: "var(--hc-green)",
              title: "Power",
              value: `${Math.round(power)} W`,
              active: false,
              open: () => moreInfo(this.home.power!),
            },
          ]
        : []),
    ];
    return html`<div class="chips">
      ${chips.map(
        (c) => html`<button class="sum ${c.active ? "active" : ""}" style="--c:${c.color}" @click=${() => (haptic("selection"), c.open())}>
          <ha-icon .icon=${c.icon}></ha-icon>
          <span class="text"><span class="t">${c.title}</span><span class="v">${c.value}</span></span>
        </button>`,
      )}
    </div>`;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      .chips {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        margin: 0 -8px;
        padding: 2px 8px;
      }
      .chips::-webkit-scrollbar {
        display: none;
      }
      @container (min-width: 760px) {
        .chips {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          overflow: visible;
        }
      }
      .sum {
        flex: none;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 14px 10px 12px;
        border-radius: 16px;
        background: var(--hc-tile);
        text-align: left;
        transition: transform 0.12s, background 0.2s;
      }
      .sum:active {
        transform: scale(0.96);
      }
      .sum ha-icon {
        --mdc-icon-size: 22px;
        color: var(--hc-text-2);
      }
      .sum.active ha-icon {
        color: var(--c);
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .t {
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
        white-space: nowrap;
      }
      .v {
        font-size: 15px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `,
  ];
}
customElements.define("home-summary", HomeSummary);

// ============================================================ alerts

const SEV_COLOR: Record<string, string> = {
  critical: "var(--hc-red)",
  warning: "var(--hc-orange)",
  active: "var(--hc-green)",
  info: "var(--hc-blue)",
};

class HomeAlerts extends HcCard {
  protected watched() {
    // Battery alerts scan every battery sensor, so check everything when one is configured.
    if ((this.home.alerts ?? []).some((a) => a.type === "battery")) return null;
    return (this.home.alerts ?? []).flatMap((a) => [a.entity, ...(a.entities ?? []), a.progress, a.end, a.remaining].filter((x): x is string => !!x));
  }

  private tap(a: Alert) {
    haptic("selection");
    const t = a.tap;
    if (t && "action" in t && t.action === "offline-list") {
      sheets.open(entityListSheet(a.key, a.title, a.icon, () => a.entities ?? []));
      return;
    }
    if (t) runAction(this.hass, t as ActionConfig, a.entity);
    else if (a.entity) moreInfo(a.entity);
  }

  render() {
    if (!this.hass) return nothing;
    const now = new Date();
    const all = evaluateAlerts(this.hass.states, this.home.alerts ?? [], now);
    this.toggleAttribute("empty", all.length === 0);
    if (!all.length) return nothing;
    // Chronic housekeeping (low batteries, offline sensors) shrinks to pills under the real alerts.
    const maintenance = all.filter((a) => a.key.startsWith("battery-") || a.key.startsWith("offline-"));
    const alerts = all.filter((a) => !maintenance.includes(a));
    return html`${alerts.length ? html`<div class="list">
      ${alerts.map(
        (a) => html`<div class="alert ${a.severity}" style="--c:${SEV_COLOR[a.severity]}">
          <button class="main" @click=${() => this.tap(a)}>
            <span class="ic"><ha-icon .icon=${a.icon}></ha-icon></span>
            <span class="text">
              <span class="name">${a.title}</span>
              ${a.message || a.endsAt || a.progress !== undefined
                ? html`<span class="sub"
                    >${[a.progress !== undefined ? `${Math.round(a.progress)}%` : "", a.endsAt ? `done ${formatTime(this.hass, a.endsAt)} (${untilText(a.endsAt, now)})` : "", a.message ?? ""]
                      .filter(Boolean)
                      .join(" · ")}</span
                  >`
                : nothing}
            </span>
          </button>
          ${a.dismiss
            ? html`<button class="dismiss" @click=${() => (haptic("success"), runAction(this.hass, a.dismiss!, a.entity))}>Dismiss</button>`
            : nothing}
          ${a.progress !== undefined ? html`<div class="progress"><div style="width:${a.progress}%"></div></div>` : nothing}
        </div>`,
      )}
    </div>` : nothing}
    ${maintenance.length
      ? html`<div class="pills">
          ${maintenance.map(
            (a) => html`<button class="chip pill" style="--c:${SEV_COLOR[a.severity]}" @click=${() => this.tap(a)} title=${a.message ?? ""}>
              <ha-icon .icon=${a.icon}></ha-icon>${a.title}
            </button>`,
          )}
        </div>`
      : nothing}`;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
      }
      :host([empty]) {
        display: none;
      }
      .list {
        display: grid;
        gap: 8px;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      }
      .pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .list + .pills {
        margin-top: 8px;
      }
      .pill {
        height: 30px;
        padding: 0 12px 0 10px;
        font-size: 13px;
        color: var(--hc-text-2);
      }
      .pill ha-icon {
        --mdc-icon-size: 16px;
        color: var(--c);
      }
      .alert {
        position: relative;
        display: flex;
        align-items: center;
        border-radius: 16px;
        background: var(--hc-tile);
        overflow: hidden;
      }
      .alert.critical {
        background: color-mix(in srgb, var(--hc-red) 22%, var(--hc-tile));
      }
      .main {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        text-align: left;
      }
      .ic {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
        flex: none;
      }
      .critical .ic {
        background: var(--c);
        color: #fff;
        animation: pulse 1.6s ease-in-out infinite;
      }
      @keyframes pulse {
        50% {
          box-shadow: 0 0 0 6px color-mix(in srgb, var(--hc-red) 25%, transparent);
        }
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .sub {
        white-space: normal;
      }
      .dismiss {
        margin-right: 10px;
        padding: 7px 12px;
        border-radius: 14px;
        background: var(--hc-fill);
        font-size: 14px;
        font-weight: 600;
        flex: none;
      }
      .progress {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        background: var(--hc-fill);
      }
      .progress div {
        height: 100%;
        background: var(--c);
        transition: width 0.4s;
      }
    `,
  ];
}
customElements.define("home-alerts", HomeAlerts);

// ============================================================ actions

class HomeActions extends HcCard {
  static properties = { ...HcCard.properties, _armed: { state: true } };
  declare _armed?: number;
  private armTimer?: ReturnType<typeof setTimeout>;

  protected watched() {
    return (this.home.actions ?? []).map((a) => a.entity).filter((x): x is string => !!x);
  }

  private run(i: number) {
    const a = this.home.actions![i];
    if (a.confirm && this._armed !== i) {
      haptic("warning");
      this._armed = i;
      clearTimeout(this.armTimer);
      this.armTimer = setTimeout(() => (this._armed = undefined), 3500);
      return;
    }
    this._armed = undefined;
    haptic("success");
    runAction(this.hass, a.tap);
  }

  render() {
    if (!this.hass) return nothing;
    return html`<div class="actions">
      ${(this.home.actions ?? []).map((a, i) => {
        const on = a.entity ? this.hass.states[a.entity]?.state === "on" : false;
        const armed = this._armed === i;
        return html`<button class="tile ${on ? "on" : ""} ${armed ? "armed" : ""}" @click=${() => this.run(i)}>
          <span class="badge-icon"><ha-icon .icon=${a.icon ?? "mdi:play"}></ha-icon></span>
          <span class="text">
            <span class="name">${a.name}</span>
            ${armed ? html`<span class="sub confirm">${typeof a.confirm === "string" ? a.confirm : "Tap again to run"}</span>` : nothing}
          </span>
        </button>`;
      })}
    </div>`;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      .actions {
        display: grid;
        gap: var(--hc-gap);
        grid-template-columns: repeat(2, 1fr);
      }
      @container (min-width: 560px) {
        .actions {
          grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
        }
      }
      .tile {
        min-height: 56px;
      }
      .badge-icon {
        color: var(--hc-indigo);
        background: color-mix(in srgb, var(--hc-indigo) 18%, transparent);
      }
      .armed {
        background: color-mix(in srgb, var(--hc-orange) 22%, var(--hc-tile));
      }
      .armed .badge-icon {
        color: var(--hc-orange);
        background: color-mix(in srgb, var(--hc-orange) 22%, transparent);
      }
      .confirm {
        color: var(--hc-orange);
      }
    `,
  ];
}
customElements.define("home-actions", HomeActions);

// ============================================================ rooms

class HomeRooms extends HcCard {
  protected watched() {
    return this.rooms().flatMap((r) => [...list(r.temperature), ...list(r.humidity), ...(r.lights ?? []), ...(r.climate ?? []), ...normalizeRoom(r).media, ...(r.openings ?? []), r.light_group ?? ""]);
  }

  private toggleLights(e: Event, r: RoomConfig) {
    e.stopPropagation();
    haptic("light");
    const st = roomStatus(this.hass.states, r);
    const target = r.light_group ?? st.lights;
    this.hass.callService("light", st.lightsOn.length ? "turn_off" : "turn_on", { entity_id: target });
  }

  private tile(r: RoomConfig) {
    const st = roomStatus(this.hass.states, r);
    const line = roomLine(st, (id) => climateLabel(this.hass.states[id]));
    const climate = [st.temperature !== undefined ? `${st.temperature.toFixed(1)}°` : "", st.humidity !== undefined ? `${Math.round(st.humidity)}%` : ""].filter(Boolean).join(" · ");
    const lit = st.lightsOn.length > 0;
    return html`<div class="room ${lit ? "lit" : ""} ${st.open.length ? "open" : ""}" role="button" tabindex="0" @click=${() => (haptic("selection"), sheetFor(r))} @keydown=${(e: KeyboardEvent) => e.key === "Enter" && sheetFor(r)}>
      <div class="top">
        <span class="r-icon"><ha-icon .icon=${r.icon}></ha-icon></span>
        <span class="flags">
          ${st.open.length ? html`<span class="flag orange" title="Open"><ha-icon icon="mdi:window-open-variant"></ha-icon></span>` : nothing}
          ${st.media.length
            ? html`<span class="flag purple" title=${st.mediaLabel ?? ""}><ha-icon .icon=${st.mediaLabel === "Playing" ? "mdi:play" : "mdi:television"}></ha-icon></span>`
            : nothing}
          ${st.climate.length ? html`<span class="flag teal" title="AC on"><ha-icon icon="mdi:air-conditioner"></ha-icon></span>` : nothing}
          ${st.lights.length
            ? html`<button class="bulb" aria-label=${lit ? `Turn off ${r.name} lights` : `Turn on ${r.name} lights`} @click=${(e: Event) => this.toggleLights(e, r)}>
                <ha-icon .icon=${lit ? "mdi:lightbulb-on" : "mdi:lightbulb-outline"}></ha-icon>
              </button>`
            : nothing}
        </span>
      </div>
      <div class="r-name">${r.name}</div>
      <div class="r-sub">${climate || " "}</div>
      <div class="r-line">${line || (st.offline.length ? `${st.offline.length} offline` : " ")}</div>
    </div>`;
  }

  render() {
    if (!this.hass) return nothing;
    const rooms = this.rooms();
    const groups = groupByFloor(rooms, floorOrder(this.hass, this.home));
    const showFloors = groups.length > 1;
    return html`${groups.map(
      (g) => html`${showFloors ? html`<div class="floor">${floorName(this.hass, this.home, g.floor)}</div>` : nothing}
        <div class="rooms">${g.rooms.map((r) => this.tile(r))}</div>`,
    )}`;
  }

  static styles = [
    tokens,
    shared,
    css`
      :host {
        display: block;
      }
      .floor {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin: 18px 4px 10px;
      }
      .floor:first-child {
        margin-top: 4px;
      }
      .rooms {
        display: grid;
        gap: var(--hc-gap);
        grid-template-columns: repeat(auto-fill, minmax(158px, 1fr));
      }
      .room {
        position: relative;
        display: flex;
        flex-direction: column;
        padding: 12px 12px 12px 14px;
        min-height: 118px;
        border-radius: 20px;
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.12s, background 0.2s;
      }
      .room:active {
        transform: scale(0.97);
      }
      @media (hover: hover) {
        .room:hover {
          background: var(--hc-tile-hover);
        }
      }
      .room:focus-visible {
        outline: 2px solid var(--hc-blue);
        outline-offset: 2px;
      }
      .top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: auto;
        padding-bottom: 8px;
      }
      .r-icon {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        color: var(--hc-text);
      }
      .lit .r-icon {
        background: color-mix(in srgb, var(--hc-yellow) 24%, transparent);
        color: var(--hc-yellow);
      }
      .flags {
        display: flex;
        gap: 4px;
        align-items: center;
      }
      .flag {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .flag ha-icon {
        --mdc-icon-size: 15px;
      }
      .flag.orange {
        color: var(--hc-orange);
        background: color-mix(in srgb, var(--hc-orange) 20%, transparent);
      }
      .flag.purple {
        color: var(--hc-purple);
        background: color-mix(in srgb, var(--hc-purple) 20%, transparent);
      }
      .flag.teal {
        color: var(--hc-teal);
        background: color-mix(in srgb, var(--hc-teal) 20%, transparent);
      }
      .bulb {
        width: 38px;
        height: 38px;
        margin: -2px -2px 0 2px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        color: var(--hc-text-2);
        transition: background 0.2s, color 0.2s, transform 0.12s;
      }
      .bulb:active {
        transform: scale(0.9);
      }
      .lit .bulb {
        background: var(--hc-yellow);
        color: #1c1c1e;
      }
      .r-name {
        font-size: 16px;
        font-weight: 700;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .r-sub,
      .r-line {
        font-size: 13px;
        font-weight: 500;
        color: var(--hc-text-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .r-sub {
        color: var(--hc-text);
        font-variant-numeric: tabular-nums;
      }
      .open .r-line {
        color: var(--hc-orange);
      }
    `,
  ];
}
customElements.define("home-rooms", HomeRooms);

// ============================================================ registration

(window as any).customCards = (window as any).customCards ?? [];
(window as any).customCards.push(
  { type: "home-header", name: "Home: header", description: "Greeting, people, weather and agenda" },
  { type: "home-summary", name: "Home: summary", description: "Climate, lights, doors & windows, media at a glance" },
  { type: "home-alerts", name: "Home: alerts", description: "Leaks, running appliances, low batteries, offline sensors" },
  { type: "home-actions", name: "Home: actions", description: "Scene and script buttons" },
  { type: "home-rooms", name: "Home: rooms", description: "Room tiles that open a room sheet" },
  { type: "home-floorplan", name: "Home: floor plan", description: "Rooms coloured by temperature or humidity, with lights, AC and open windows" },
);
