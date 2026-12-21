import { useRef } from "react";
import type { RouteMapHandle } from "@/components/tours/RouteMap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTourFit } from "@/hooks/useTourFit";
import { useTourLoop } from "@/hooks/useTourLoop";
import { useTourPlayer } from "@/hooks/useTourPlayer";
import { useTourVisibility } from "@/hooks/useTourVisibility";
import { clamp } from "@/lib/math";
import type { ScreenStop } from "@/types/tour";
import { STAY } from "../constants";
import { useScreenGeometry } from "./useScreenGeometry";
import { useScreenRoute } from "./useScreenRoute";
import { useSwipe } from "./useSwipe";
import { useZoom } from "./useZoom";

/** Everything a platform tour does: its clock, the route measured from the page, the dot, the window's zoom, swipes. */
export function useScreenTour(stops: readonly ScreenStop[]) {
  const reduced = useReducedMotion();
  const fit = useTourFit();
  const sceneRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const winRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<RouteMapHandle>(null);
  const { inView, near } = useTourVisibility(sceneRef);

  const player = useTourPlayer({ count: stops.length, stay: STAY, reduced });
  const { current } = player;
  const { geometry, screenHeight } = useScreenGeometry({
    sceneRef,
    viewRef,
    winRef,
    screenRef,
    controlsRef,
    barsRef: player.barsRef,
    fit,
    count: stops.length,
  });
  const route = useScreenRoute({ geometry, mapRef, winRef, screenRef, targetRef: player.targetRef, stops, current, fit, reduced });
  const zoom = useZoom({ current, focused: Boolean(stops[current].focus), inView, reduced, runs: player.runs });
  const swipe = useSwipe((step) => player.goTo(clamp(current + step, 0, player.last)));

  const toggle = useTourLoop({ player, inView, held: swipe.held, follow: route.follow, reset: route.reset });

  return {
    fit,
    near,
    sceneRef,
    viewRef,
    winRef,
    screenRef,
    controlsRef,
    mapRef,
    player,
    geometry,
    screenHeight,
    passed: route.passed,
    zoom,
    swipe: swipe.handlers,
    toggle,
  };
}
