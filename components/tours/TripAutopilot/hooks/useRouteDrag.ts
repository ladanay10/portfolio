import { useRef, type PointerEvent, type RefObject } from "react";
import { clamp } from "@/lib/math";
import { DRAG } from "../constants";

type Options = {
  viewRef: RefObject<HTMLDivElement | null>;
  targetRef: RefObject<number>;
  /** The whole route is on screen: nothing to drag. */
  fit: boolean;
  last: number;
  runs: boolean;
  goTo: (stop: number) => void;
};

/**
 * On a touch screen the route can be dragged: the dot follows the finger, and letting go settles on the stop it
 * started from, or on the next one after a long enough drag.
 */
export function useRouteDrag({ viewRef, targetRef, fit, last, runs, goTo }: Options) {
  const dragRef = useRef<{ x: number; from: number } | null>(null);

  /** How far the finger has moved, in stops. */
  function moved(event: PointerEvent) {
    const view = viewRef.current;
    if (!dragRef.current || !view) return 0;
    return (dragRef.current.x - event.clientX) / (view.clientWidth * DRAG.stop);
  }

  const handlers = {
    onPointerDown(event: PointerEvent) {
      if (event.pointerType === "mouse" || fit) return;
      dragRef.current = { x: event.clientX, from: clamp(Math.round(targetRef.current), 0, last) };
    },
    onPointerMove(event: PointerEvent) {
      const distance = moved(event);
      if (dragRef.current && Math.abs(distance) > DRAG.start) targetRef.current = clamp(dragRef.current.from + distance, 0, last);
    },
    onPointerUp(event: PointerEvent) {
      const distance = moved(event);
      if (dragRef.current && Math.abs(distance) > DRAG.start) {
        goTo(clamp(dragRef.current.from + (Math.abs(distance) > DRAG.turn ? Math.sign(distance) : 0), 0, last));
      }
      dragRef.current = null;
    },
    onPointerCancel() {
      if (dragRef.current && Math.abs(targetRef.current - dragRef.current.from) > DRAG.start && !runs) targetRef.current = dragRef.current.from;
      dragRef.current = null;
    },
  };

  return { held: () => dragRef.current !== null, handlers };
}
