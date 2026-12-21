import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type { RouteMapHandle } from "@/components/tours/RouteMap";
import { drive, passedStops } from "@/lib/route";
import type { Route } from "@/types/route";
import { FAR } from "../constants";
import { cameraShot, nextBack, nextLeg } from "../helpers";

type Options = {
  viewRef: RefObject<HTMLDivElement | null>;
  railRef: RefObject<HTMLDivElement | null>;
  mapRef: RefObject<RouteMapHandle | null>;
  /** Where the clock wants the dot, in legs. */
  targetRef: RefObject<number>;
  route: Route;
  fit: boolean;
  tall: boolean;
  reduced: boolean;
};

/**
 * Drives the dot and points the camera. On a computer the whole route is on screen and only the dot moves.
 * Elsewhere the camera follows the dot from phone to phone. The dot has a top speed: sent further than the next
 * stop it falls behind, and the camera pulls back until it catches up, the way a navigation map does.
 */
export function useTripCamera({ viewRef, railRef, mapRef, targetRef, route, fit, tall, reduced }: Options) {
  /* In legs: where the dot is now. -1 is the start of the route, 0 the first stop. */
  const legRef = useRef(-1);
  /* How far the camera is pulled back: 0 is close, 1 shows as much of the route as it can. */
  const backRef = useRef(0);
  const [passed, setPassed] = useState(0);
  const [far, setFar] = useState(false);

  const draw = useCallback(() => {
    const view = viewRef.current;
    const rail = railRef.current;
    if (!view || !rail) return;
    const { travelled, centre } = drive(route, legRef.current);
    const point = mapRef.current?.place(travelled);
    if (!point) return;
    setPassed(passedStops(route, travelled));
    if (fit) {
      rail.style.transform = "";
      return setFar(false);
    }
    const { x, zoom } = cameraShot({
      route,
      dotX: point.x,
      centre,
      target: targetRef.current,
      back: backRef.current,
      railWidth: rail.offsetWidth,
      viewWidth: view.clientWidth,
      tall,
    });
    rail.style.transform = `translate3d(${-x}px, 0, 0) scale(${zoom})`;
    setFar((was) => backRef.current > (was ? FAR.leave : FAR.enter));
  }, [fit, mapRef, railRef, route, tall, targetRef, viewRef]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const observer = new ResizeObserver(draw);
    observer.observe(view);
    return () => observer.disconnect();
  }, [draw, viewRef]);

  /** One frame: the dot closes in on its target, and the camera pulls back while it lags. */
  function follow(seconds: number) {
    const target = targetRef.current;
    const gap = target - legRef.current;
    if (gap === 0 && backRef.current === 0) return;
    legRef.current = nextLeg({ leg: legRef.current, target, back: backRef.current, seconds, fit, reduced });
    backRef.current = nextBack({ gap, back: backRef.current, seconds, fit, reduced });
    draw();
  }

  /** Back to the start of the route, close, for playing again. */
  function reset() {
    legRef.current = -1;
    backRef.current = 0;
    draw();
  }

  return { passed, far, follow, reset };
}
