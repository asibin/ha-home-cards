import { html, nothing, type TemplateResult } from "lit";
import { climateLabel } from "./controls.ts";
import { haptic, isAvailable, type Hass } from "./ha.ts";

const CARD_STATES = new Set(["playing", "paused", "buffering"]);

/** A media player's tile, or its configured card while it plays or is paused. */
function mediaItem(hass: Hass, room: RoomConfig, id: string, label: string) {
  const card = room.media_cards?.[id];
  if (card && CARD_STATES.has(hass.states[id]?.state)) return html`<hc-embed .hass=${hass} .config=${card}></hc-embed>`;
  return html`<hc-media .hass=${hass} .entity=${id} .label=${label}></hc-media>`;
}
import { list, normalizeRoom, roomLine, roomStatus, shortName, summarize, type RoomConfig } from "./model.ts";
import { planWatched, type PlanConfig } from "./plan.ts";
import type { SheetContent } from "./sheet.ts";

/** Display names from `home_cards.names`, set by the cards. */
export const labels: { names: Record<string, string> } = { names: {} };

function lbl(hass: Hass, id: string, room?: string): string {
  const named = labels.names[id];
  if (named) return named;
  const n = shortName(hass.states[id]?.attributes.friendly_name ?? id);
  return room ? stripRoom(n, room) : n;
}

function title(text: string, action?: TemplateResult) {
  return html`<div class="st"><span>${text}</span>${action ?? nothing}</div>`;
}

function lightsAction(hass: Hass, ids: string[]) {
  const anyOn = ids.some((id) => hass.states[id]?.state === "on");
  return html`<button
    class="st-action"
    @click=${() => {
      haptic("light");
      hass.callService("light", anyOn ? "turn_off" : "turn_on", { entity_id: ids });
    }}
  >
    ${anyOn ? "Turn all off" : "Turn all on"}
  </button>`;
}


function grid(items: TemplateResult[]) {
  return html`<div class="grid">${items}</div>`;
}

export function roomSubtitle(hass: Hass, room: RoomConfig): string {
  const st = roomStatus(hass.states, room);
  const parts: string[] = [];
  if (st.temperature !== undefined) parts.push(`${st.temperature.toFixed(1)}°`);
  if (st.humidity !== undefined) parts.push(`${Math.round(st.humidity)}% humidity`);
  const line = roomLine(st, (id) => climateLabel(hass.states[id]));
  if (line) parts.push(line);
  return parts.join(" · ");
}

export function roomWatched(room: RoomConfig): string[] {
  return [
    ...list(room.temperature),
    ...list(room.humidity),
    ...(room.lights ?? []),
    ...(room.scenes ?? []),
    ...(room.climate ?? []),
    ...normalizeRoom(room).media,
    ...(room.openings ?? []),
    ...(room.sensors ?? []),
    ...(room.groups ?? []).flatMap((g) => g.entities),
  ];
}

export function roomSheet(room: RoomConfig): SheetContent {
  return {
    key: `room:${room.area}`,
    title: room.name ?? room.area,
    icon: room.icon,
    subtitle: (hass) => roomSubtitle(hass, room),
    // Embedded HA cards need every update.
    watched: () => (room.extras?.length || Object.keys(room.media_cards ?? {}).length ? null : roomWatched(room)),
    render: (hass) => {
      const lights = (room.lights ?? []).filter((id) => hass.states[id]);
      const scenes = (room.scenes ?? []).filter((id) => hass.states[id]);
      const climate = (room.climate ?? []).filter((id) => hass.states[id]);
      const media = normalizeRoom(room).media.filter((id) => hass.states[id]);
      const openings = (room.openings ?? []).filter((id) => hass.states[id]);
      const sensors = (room.sensors ?? []).filter((id) => hass.states[id]);
      const hasTemp = list(room.temperature).some((id) => hass.states[id]);
      const hasHum = list(room.humidity).some((id) => hass.states[id]);
      return html`
        ${scenes.length
          ? html`<div class="scroller" style="margin-top:6px">
              ${scenes.map((id) => html`<hc-scene .hass=${hass} .entity=${id} .label=${lbl(hass, id, room.name)}></hc-scene>`)}
            </div>`
          : nothing}
        ${lights.length
          ? html`${title("Lights", lights.length > 1 ? lightsAction(hass, lights) : undefined)}
            ${grid(lights.map((id) => html`<hc-light .hass=${hass} .entity=${id} .label=${lbl(hass, id, room.name)}></hc-light>`))}`
          : nothing}
        ${climate.length || hasTemp || hasHum
          ? html`${title("Climate")}
            ${hasTemp || hasHum
              ? html`<div class="trends">
                  ${hasTemp ? html`<hc-trend-tile .hass=${hass} .entity=${room.temperature} measure="temperature"></hc-trend-tile>` : nothing}
                  ${hasHum ? html`<hc-trend-tile .hass=${hass} .entity=${room.humidity} measure="humidity"></hc-trend-tile>` : nothing}
                </div>`
              : nothing}
            <div class="stack">
              ${climate.map((id) => html`<hc-climate .hass=${hass} .entity=${id} .sensor=${room.temperature} .label=${lbl(hass, id, room.name)}></hc-climate>`)}
            </div>`
          : nothing}
        ${media.length
          ? html`${title("Media")}
            <div class="stack">${media.map((id) => mediaItem(hass, room, id, lbl(hass, id, room.name)))}</div>`
          : nothing}
        ${room.extras?.map(
          (x) => html`${x.title ? title(x.title) : nothing}
            <div class="stack extra ${x.title ? "" : "untitled"}">${x.cards.map((c) => html`<hc-embed .hass=${hass} .config=${c}></hc-embed>`)}</div>`,
        )}
        ${room.groups?.map((g) => {
          const ids = g.entities.filter((id) => hass.states[id]);
          return ids.length ? html`${title(g.title)} ${grid(ids.map((id) => html`<hc-entity .hass=${hass} .entity=${id} .label=${lbl(hass, id, room.name)}></hc-entity>`))}` : nothing;
        })}
        ${openings.length
          ? html`${title("Doors & windows")}
            ${grid(openings.map((id) => html`<hc-entity .hass=${hass} .entity=${id} .label=${lbl(hass, id, room.name)}></hc-entity>`))}`
          : nothing}
        ${sensors.length
          ? html`${title("Sensors")}
            ${grid(sensors.map((id) => html`<hc-entity .hass=${hass} .entity=${id} .label=${lbl(hass, id, room.name)}></hc-entity>`))}`
          : nothing}
      `;
    },
  };
}

/** "Living Room Hue Play Left" in the Living Room sheet -> "Hue Play Left". */
export function stripRoom(name: string, room: string): string {
  const variants = [room, room.replace(/'s\b/i, "s"), room.replace(/\s+room$/i, ""), room.replace(/'s\s+room$/i, "s bedroom")].filter(Boolean);
  for (const v of variants) {
    const re = new RegExp(`^${v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+`, "i");
    if (re.test(name)) {
      const rest = name.replace(re, "");
      return rest.charAt(0).toUpperCase() + rest.slice(1);
    }
  }
  return name;
}

export function lightsSheet(rooms: RoomConfig[]): SheetContent {
  const all = () => rooms.flatMap((r) => r.lights ?? []);
  return {
    key: "lights",
    title: "Lights",
    icon: "mdi:lightbulb-group",
    subtitle: (hass) => {
      const n = summarize(hass.states, rooms).lightsOnCount;
      return n ? `${n} on` : "All off";
    },
    watched: all,
    render: (hass) => {
      const on = summarize(hass.states, rooms).lightsOn;
      const ids = all().filter((id) => hass.states[id]);
      return html`${on.length
          ? html`<div class="st" style="margin-top:4px"><span></span>${lightsAction(hass, on.flatMap((x) => x.ids))}</div>`
          : nothing}
        ${rooms
          .filter((r) => (r.lights ?? []).some((id) => hass.states[id]))
          .map(
            (r) => html`${title(r.name ?? r.area)}
            ${grid(
              (r.lights ?? [])
                .filter((id) => ids.includes(id))
                .map((id) => html`<hc-light .hass=${hass} .entity=${id} .label=${lbl(hass, id, r.name)}></hc-light>`),
            )}`,
          )}`;
    },
  };
}

export function climateSheet(rooms: RoomConfig[], openRoom: (r: RoomConfig) => void, plan?: PlanConfig): SheetContent {
  return {
    key: "climate",
    title: "Climate",
    icon: "mdi:thermometer",
    watched: () => [...rooms.flatMap((r) => [...list(r.temperature), ...list(r.humidity), ...(r.climate ?? [])]), ...planWatched(plan, rooms)],
    render: (hass) => {
      const acs = rooms.flatMap((r) => (r.climate ?? []).filter((id) => hass.states[id]).map((id) => ({ r, id })));
      const withData = rooms.filter((r) => list(r.temperature).length || list(r.humidity).length);
      return html`${plan?.floors?.length ? html`<hc-floorplan .hass=${hass} .plan=${plan} .rooms=${rooms} .open=${openRoom}></hc-floorplan>${title("By room")}` : nothing}
        <hc-climate-overview .hass=${hass} .rooms=${withData} .open=${openRoom} .toggle=${!plan?.floors?.length}></hc-climate-overview>
        ${acs.length
          ? html`${title("Air conditioning")}
            <div class="stack">${acs.map(({ r, id }) => html`<hc-climate .hass=${hass} .entity=${id} .sensor=${r.temperature} .label=${r.name}></hc-climate>`)}</div>`
          : nothing}`;
    },
  };
}

export function entityListSheet(key: string, heading: string, icon: string, ids: () => string[], empty = "Nothing here"): SheetContent {
  return {
    key,
    title: heading,
    icon,
    watched: ids,
    render: (hass) => {
      const items = ids().filter((id) => hass.states[id]);
      return html`${items.length
          ? html`<div class="grid" style="margin-top:6px">
              ${items.map((id) => html`<hc-entity .hass=${hass} .entity=${id} .label=${lbl(hass, id)}></hc-entity>`)}
            </div>`
          : html`<div class="empty">${empty}</div>`}`;
    },
  };
}

export function openingsSheet(rooms: RoomConfig[]): SheetContent {
  return {
    key: "openings",
    title: "Doors & windows",
    icon: "mdi:window-open-variant",
    subtitle: (hass) => {
      const s = summarize(hass.states, rooms);
      return s.open.length ? `${s.open.length} open` : "All closed";
    },
    watched: () => rooms.flatMap((r) => r.openings ?? []),
    render: (hass) => {
      const rank = (id: string) => (hass.states[id]?.state === "on" ? 0 : isAvailable(hass.states[id]) ? 1 : 2);
      return html`${rooms
          .filter((r) => (r.openings ?? []).some((id) => hass.states[id]))
          .map(
            (r) => html`${title(r.name ?? r.area)}
            ${grid(
              [...(r.openings ?? [])]
                .filter((id) => hass.states[id])
                .sort((a, b) => rank(a) - rank(b))
                .map((id) => html`<hc-entity .hass=${hass} .entity=${id} .label=${lbl(hass, id, r.name)}></hc-entity>`),
            )}`,
          )}`;
    },
  };
}

export function mediaSheet(rooms: RoomConfig[]): SheetContent {
  return {
    key: "media",
    title: "Media",
    icon: "mdi:play-circle",
    watched: () => (rooms.some((r) => Object.keys(r.media_cards ?? {}).length) ? null : rooms.flatMap((r) => normalizeRoom(r).media)),
    render: (hass) => {
      const rank = (id: string) => (["playing", "on", "buffering"].includes(hass.states[id]?.state) ? 0 : hass.states[id]?.state === "paused" ? 1 : isAvailable(hass.states[id]) ? 2 : 3);
      return html`${rooms
          .map((r) => normalizeRoom(r))
          .filter((r) => r.media.some((id) => hass.states[id]))
          .sort((a, b) => Math.min(...a.media.map(rank)) - Math.min(...b.media.map(rank)))
          .map(
            (r) => html`${title(r.name ?? r.area)}
              <div class="stack">
                ${[...r.media]
                  .filter((id) => hass.states[id])
                  .sort((a, b) => rank(a) - rank(b))
                  .map((id) => mediaItem(hass, r, id, lbl(hass, id, r.name)))}
              </div>`,
          )}`;
    },
  };
}

export function cardSheet(key: string, heading: string, icon: string, cards: Record<string, unknown>[]): SheetContent {
  return {
    key,
    title: heading,
    icon,
    watched: () => null,
    render: (hass) => html`<div class="stack extra" style="margin-top:6px">${cards.map((c) => html`<hc-embed .hass=${hass} .config=${c}></hc-embed>`)}</div>`,
  };
}
