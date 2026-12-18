/**
 * Tap / long-press / horizontal-drag on one element. Vertical movement is left
 * to the browser so lists still scroll (pair with `touch-action: pan-y`).
 */
export interface GestureHandlers {
  tap?: () => void;
  hold?: () => void;
  /** Return false to disable dragging for this press. */
  dragStart?: () => boolean;
  /** dx in px since press, el width. */
  drag?: (dx: number, width: number) => void;
  dragEnd?: () => void;
}

export function attachGesture(el: HTMLElement, h: GestureHandlers): () => void {
  let x0 = 0;
  let y0 = 0;
  let id: number | null = null;
  let mode: "pending" | "drag" | "held" | "cancel" = "cancel";
  let timer: ReturnType<typeof setTimeout> | undefined;

  const clear = () => {
    if (timer) clearTimeout(timer);
    timer = undefined;
  };

  const down = (e: PointerEvent) => {
    if (e.button !== 0 || id !== null) return;
    if ((e.target as HTMLElement).closest("[data-no-gesture]")) return;
    id = e.pointerId;
    x0 = e.clientX;
    y0 = e.clientY;
    mode = "pending";
    clear();
    if (h.hold) {
      timer = setTimeout(() => {
        if (mode !== "pending") return;
        mode = "held";
        h.hold!();
      }, 520);
    }
  };

  const move = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - x0;
    const dy = e.clientY - y0;
    if (mode === "pending") {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        mode = "cancel";
        clear();
        return;
      }
      if (Math.abs(dx) > 8 && h.drag && (h.dragStart?.() ?? true)) {
        mode = "drag";
        clear();
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* pointer already gone */
        }
      } else if (Math.abs(dx) > 8) {
        mode = "cancel";
        clear();
      }
    }
    if (mode === "drag") {
      e.preventDefault();
      h.drag!(dx, el.getBoundingClientRect().width);
    }
  };

  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    clear();
    if (mode === "pending") h.tap?.();
    else if (mode === "drag") h.dragEnd?.();
    mode = "cancel";
    id = null;
  };

  const cancel = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    clear();
    if (mode === "drag") h.dragEnd?.();
    mode = "cancel";
    id = null;
  };

  const key = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      h.tap?.();
    }
  };
  const menu = (e: Event) => e.preventDefault();

  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", cancel);
  el.addEventListener("keydown", key);
  el.addEventListener("contextmenu", menu);
  return () => {
    clear();
    el.removeEventListener("pointerdown", down);
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerup", up);
    el.removeEventListener("pointercancel", cancel);
    el.removeEventListener("keydown", key);
    el.removeEventListener("contextmenu", menu);
  };
}
