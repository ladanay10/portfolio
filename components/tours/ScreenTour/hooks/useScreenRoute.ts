import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { RouteMapHandle } from "@/components/tours/RouteMap";
import { clamp } from "@/lib/math";
import { approach } from "@/lib/motion";
import { drive, passedStops } from "@/lib/route";
import type { ScreenStop } from "@/types/tour";
import { CLOSE_ENOUGH } from "../constants";
import { shape } from "../helpers/screen";
import type { Geometry } from "../types";

type Options = {
  geometry: Geometry | null;
  mapRef: RefObject<RouteMapHandle | null>;
  winRef: RefObject<HTMLElement | null>;
  screenRef: RefObject<HTMLDivElement | null>;
  /** Where the clock wants the dot, in legs. */
  targetRef: RefObject<number>;
  stops: readonly ScreenStop[];
  current: number;
  fit: boolean;
  reduced: boolean;
};

/** Drives the dot toward where the clock wants it, with the window riding above it as far as the page allows. */
export function useScreenRoute({ geometry, mapRef, winRef, screenRef, targetRef, stops, current, fit, reduced }: Options) {
  /* In legs: where the dot is now. -1 is the start of the route, 0 the first stop. */
  const legRef = useRef(-1);
  const [passed, setPassed] = useState(0);

  const draw = useCallback(() => {
    if (!geometry) return;
    const { route, u, top, width } = geometry;
    const { travelled } = drive(route, legRef.current);
    const point = mapRef.current?.place(travelled, top);
    if (!point) return;
    setPassed(passedStops(route, travelled));
    const win = winRef.current;
    const screen = screenRef.current;
    if (!win || !screen) return;
    /* The window's width is the one it is turning to. */
    const w = screen.offsetHeight * shape(stops[current]);
    const x = fit ? clamp(point.x * u - w / 2, 0, width - w) : 0;
    win.style.transform = x ? `translate3d(${x.toFixed(1)}px, 0, 0)` : "";
  }, [current, fit, geometry, mapRef, screenRef, stops, winRef]);

  useLayoutEffect(draw, [draw]);

  /** One frame: the dot closes in on its target, quickly at first. */
  function follow(seconds: number) {
    const target = targetRef.current;
    if (target === legRef.current) return;
    legRef.current = approach(legRef.current, target, { seconds, reduced, closeEnough: CLOSE_ENOUGH });
    draw();
  }

  /** Back to the start of the route, for playing again. */
  function reset() {
    legRef.current = -1;
    draw();
  }

  return { passed, follow, reset };
}
