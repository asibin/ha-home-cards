import { LitElement, type PropertyValues } from "lit";
import { getLovelace, type Hass } from "./ha.ts";
import { normalizeRoom, type HomeConfig, type RoomConfig } from "./model.ts";
import { sheets } from "./sheet.ts";
import { labels } from "./views.ts";

/** Dashboard-level `home_cards:` merged with the card's own config (card wins). */
export function homeConfig(card: Record<string, unknown> = {}): HomeConfig {
  const dash = (getLovelace()?.config?.home_cards ?? {}) as Partial<HomeConfig>;
  const { type: _t, ...own } = card;
  const cfg = { rooms: [], ...dash, ...(own as Partial<HomeConfig>) };
  labels.names = { ...labels.names, ...(cfg.names ?? {}) };
  return cfg;
}

/** Fills in name/icon/floor from the area registry. */
export function resolveRoom(hass: Hass, room: RoomConfig): RoomConfig {
  const area = hass.areas?.[room.area];
  return {
    ...normalizeRoom(room),
    name: room.name ?? area?.name ?? room.area,
    icon: room.icon ?? area?.icon ?? "mdi:texture-box",
    floor: room.floor ?? area?.floor_id ?? undefined,
  };
}

export function floorName(hass: Hass, cfg: HomeConfig, floor: string): string {
  return cfg.floors?.find((f) => f.id === floor)?.name ?? hass.floors?.[floor]?.name ?? (floor || "Other");
}

export function floorOrder(hass: Hass, cfg: HomeConfig): string[] {
  if (cfg.floors?.length) return cfg.floors.map((f) => f.id);
  return Object.values(hass.floors ?? {})
    .sort((a, b) => (a.level ?? 0) - (b.level ?? 0))
    .map((f) => f.floor_id);
}

/**
 * Base for all cards: holds hass, reflects dark mode, re-renders only when an
 * entity it watches changed, and keeps the shared sheet supplied with hass.
 */
export abstract class HcCard extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };
  declare hass: Hass;
  declare _config: Record<string, any>;
  protected home!: HomeConfig;

  setConfig(config: Record<string, any>) {
    this._config = config;
  }

  /** Entity ids this card renders; null means re-render on every update. */
  protected watched(): Iterable<string> | null {
    return null;
  }

  connectedCallback() {
    super.connectedCallback();
    this.home = homeConfig(this._config);
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (changed.has("_config")) {
      this.home = homeConfig(this._config);
      return true;
    }
    if (!changed.has("hass")) return true;
    const old = changed.get("hass") as Hass | undefined;
    if (!old || old.themes?.darkMode !== this.hass.themes?.darkMode || old.locale !== this.hass.locale) return true;
    const ids = this.watched();
    if (!ids) return true;
    for (const id of ids) if (old.states[id] !== this.hass.states[id]) return true;
    return false;
  }

  protected willUpdate(changed: PropertyValues) {
    if (changed.has("hass") && this.hass) {
      this.toggleAttribute("dark", !!this.hass.themes?.darkMode);
      sheets.setHass(this.hass);
    }
  }

  getCardSize() {
    return 3;
  }

  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }

  protected rooms(): RoomConfig[] {
    return (this.home.rooms ?? []).map((r) => resolveRoom(this.hass, r));
  }
}
