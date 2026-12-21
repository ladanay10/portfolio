import { useMemo, useRef } from "react";
import type { RouteMapHandle } from "@/components/tours/RouteMap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTourFit } from "@/hooks/useTourFit";
import { useTourLoop } from "@/hooks/useTourLoop";
import { useTourPlayer } from "@/hooks/useTourPlayer";
import { useTourVisibility } from "@/hooks/useTourVisibility";
import { plan } from "@/lib/route";
import type { PhoneStop } from "@/types/tour";
import { LAYOUT, STAY, TALL } from "../constants";
import { useRouteDrag } from "./useRouteDrag";
import { useTripCamera } from "./useTripCamera";

/** Everything the DriveMate tour does: its clock, the dot and the camera, and dragging the route. */
export function useTripAutopilot(stops: readonly PhoneStop[]) {
  const reduced = useReducedMotion();
  const fit = useTourFit();
  const tall = useMediaQuery(TALL) && !fit;
  const route = useMemo(() => plan(fit ? LAYOUT.fit : tall ? LAYOUT.tall : LAYOUT.wide, stops.length), [fit, stops.length, tall]);

  const viewRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<RouteMapHandle>(null);
  const { inView, near } = useTourVisibility(viewRef);

  const player = useTourPlayer({ count: stops.length, stay: STAY, reduced });
  const camera = useTripCamera({ viewRef, railRef, mapRef, targetRef: player.targetRef, route, fit, tall, reduced });
  const drag = useRouteDrag({ viewRef, targetRef: player.targetRef, fit, last: player.last, runs: player.runs, goTo: player.goTo });

  const toggle = useTourLoop({ player, inView, held: drag.held, follow: camera.follow, reset: camera.reset });

  return { fit, tall, near, route, viewRef, railRef, mapRef, player, camera, drag: drag.handlers, toggle };
}
