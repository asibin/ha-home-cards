// Minimal Home Assistant frontend types and helpers. Only what the cards use.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HassArea {
  area_id: string;
  name: string;
  icon?: string | null;
  floor_id?: string | null;
  picture?: string | null;
}

export interface HassFloor {
  floor_id: string;
  name: string;
  level?: number | null;
  icon?: string | null;
}

export interface HassEntityReg {
  entity_id: string;
  device_id?: string | null;
  area_id?: string | null;
  hidden?: boolean;
  entity_category?: string | null;
}

export interface HassDevice {
  id: string;
  area_id?: string | null;
}

export interface Hass {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassEntityReg>;
  devices?: Record<string, HassDevice>;
  areas?: Record<string, HassArea>;
  floors?: Record<string, HassFloor>;
  user?: { name: string; id: string };
  locale: { language: string; time_format?: string };
  themes?: { darkMode?: boolean };
  connection: {
    subscribeMessage<T>(cb: (msg: T) => void, msg: Record<string, unknown>): Promise<() => void>;
  };
  callService(domain: string, service: string, data?: Record<string, unknown>, target?: Record<string, unknown>): Promise<unknown>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  callApi<T>(method: string, path: string, data?: unknown): Promise<T>;
  hassUrl(path?: string): string;
  formatEntityState?(stateObj: HassEntity, state?: string): string;
}

export type ActionConfig =
  | { action: "toggle" | "more-info"; entity?: string }
  | { action: "navigate"; navigation_path: string }
  | { action: "url"; url_path: string }
  | { action: "perform-action" | "call-service"; perform_action?: string; service?: string; data?: Record<string, unknown>; target?: Record<string, unknown> }
  | { action: "none" };

export const UNAVAILABLE = new Set(["unavailable", "unknown"]);

export function isAvailable(s?: HassEntity): s is HassEntity {
  return !!s && !UNAVAILABLE.has(s.state);
}

export function fire(node: EventTarget, type: string, detail: unknown = {}) {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
}

/** The <home-assistant> element: events dispatched on it reach HA's own handlers. */
export function haRoot(): HTMLElement | null {
  return document.querySelector("home-assistant");
}

export function moreInfo(entityId: string) {
  const root = haRoot();
  if (root) fire(root, "hass-more-info", { entityId });
}

export function navigate(path: string) {
  const go = () => {
    history.pushState(null, "", path);
    fire(window, "location-changed", { replace: false });
  };
  // From inside a sheet: step back out of the sheet's history entry first, which closes it,
  // so Back from the new page returns to the dashboard rather than to a closed sheet.
  if (history.state?.hcSheet) {
    window.addEventListener("popstate", () => setTimeout(go, 0), { once: true });
    history.back();
  } else go();
}

export function haptic(kind: "light" | "selection" | "success" | "warning" | "failure" = "light") {
  const root = haRoot();
  if (root) fire(root, "haptic", kind);
  if (kind !== "selection") navigator.vibrate?.(8);
}

export async function runAction(hass: Hass, action: ActionConfig | undefined, entityId?: string) {
  if (!action || action.action === "none") return;
  switch (action.action) {
    case "toggle": {
      const id = action.entity ?? entityId;
      if (id) await hass.callService("homeassistant", "toggle", { entity_id: id });
      return;
    }
    case "more-info": {
      const id = action.entity ?? entityId;
      if (id) moreInfo(id);
      return;
    }
    case "navigate":
      navigate(action.navigation_path);
      return;
    case "url":
      window.open(action.url_path, "_blank");
      return;
    case "perform-action":
    case "call-service": {
      const svc = action.perform_action ?? action.service;
      if (!svc) return;
      const [domain, service] = svc.split(".", 2);
      await hass.callService(domain, service, action.data ?? {}, action.target);
      return;
    }
  }
}

/** The dashboard's lovelace object (same lookup button-card uses), for dashboard-level config. */
export function getLovelace(): { config: Record<string, any> } | null {
  let root: any = document.querySelector("home-assistant");
  root = root?.shadowRoot?.querySelector("home-assistant-main");
  root = root?.shadowRoot;
  root = root?.querySelector("ha-drawer partial-panel-resolver, app-drawer-layout partial-panel-resolver");
  root = root?.shadowRoot || root;
  root = root?.querySelector("ha-panel-lovelace");
  root = root?.shadowRoot?.querySelector("hui-root");
  return root?.lovelace ?? null;
}

export function name(hass: Hass, id: string, fallback?: string): string {
  return fallback ?? hass.states[id]?.attributes.friendly_name ?? id;
}

export function formatState(hass: Hass, s: HassEntity): string {
  if (hass.formatEntityState) return hass.formatEntityState(s);
  const unit = s.attributes.unit_of_measurement;
  return unit ? `${s.state} ${unit}` : s.state;
}

export function numeric(s?: HassEntity): number | undefined {
  if (!isAvailable(s)) return undefined;
  const n = Number(s.state);
  return Number.isFinite(n) ? n : undefined;
}

export function hour12(hass: Hass): boolean | undefined {
  const f = hass.locale.time_format;
  if (f === "24") return false;
  if (f === "12") return true;
  return undefined;
}

export function formatTime(hass: Hass, d: Date): string {
  return d.toLocaleTimeString(hass.locale.language, { hour: "numeric", minute: "2-digit", hour12: hour12(hass) });
}

export function entityPicture(hass: Hass, s?: HassEntity): string | undefined {
  const p = s?.attributes.entity_picture as string | undefined;
  if (!p) return undefined;
  return p.startsWith("/") ? hass.hassUrl(p) : p;
}

export const WEATHER_ICONS: Record<string, string> = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};

export const WEATHER_TEXT: Record<string, string> = {
  "clear-night": "Clear",
  cloudy: "Cloudy",
  exceptional: "Exceptional",
  fog: "Fog",
  hail: "Hail",
  lightning: "Thunderstorms",
  "lightning-rainy": "Thunderstorms",
  partlycloudy: "Partly cloudy",
  pouring: "Heavy rain",
  rainy: "Rain",
  snowy: "Snow",
  "snowy-rainy": "Sleet",
  sunny: "Sunny",
  windy: "Windy",
  "windy-variant": "Windy",
};
