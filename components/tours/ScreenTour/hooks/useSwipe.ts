import { useRef, type PointerEvent } from "react";
import { SWIPE } from "../constants";

/** A sideways swipe on a touch screen turns to the next stop (1) or the previous one (-1). A mouse drags nothing. */
export function useSwipe(onSwipe: (step: 1 | -1) => void) {
  const startRef = useRef<{ x: number; y: number } | null>(null);

  const handlers = {
    onPointerDown(event: PointerEvent) {
      if (event.pointerType !== "mouse") startRef.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUp(event: PointerEvent) {
      const from = startRef.current;
      startRef.current = null;
      if (!from) return;
      const dx = event.clientX - from.x;
      if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(event.clientY - from.y)) onSwipe(dx > 0 ? -1 : 1);
    },
    onPointerCancel() {
      startRef.current = null;
    },
  };

  return { held: () => startRef.current !== null, handlers };
}

export type SwipeHandlers = ReturnType<typeof useSwipe>["handlers"];
