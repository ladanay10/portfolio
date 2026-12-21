"use client";

import { RouteMap } from "@/components/tours/RouteMap";
import { TourControls } from "@/components/tours/TourControls";
import { cssVars } from "@/lib/css";
import type { PhoneStop } from "@/types/tour";
import { MAP_HEIGHT, STREETS } from "./constants";
import { useTripAutopilot } from "./hooks/useTripAutopilot";
import { TripStop } from "./TripStop";
import { styles } from "./styles";

type Props = {
  stops: readonly PhoneStop[];
  /** The tour's name for screen readers, and the colour of its route. */
  label: string;
  accent: string;
};

/*
 * The app records trips, so its screens are laid out as one. A dot drives along the route on its own and waits
 * at every stop, and each phone wakes up when the dot arrives. The chapters under the scene work like a video's.
 * Everything is measured in one unit (--u in the stylesheet), so the route and the phones scale together; like
 * streets on the app's map, the route is slightly tilted.
 */
export function TripAutopilot({ stops, label, accent }: Props) {
  const { fit, tall, near, route, viewRef, railRef, mapRef, player, camera, drag, toggle } = useTripAutopilot(stops);

  return (
    <div className={styles.scene} style={cssVars({ "--accent": accent, "--count": stops.length })} role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={viewRef} className={styles.view} data-slot="view" {...drag}>
        <div ref={railRef} className={styles.rail} data-slot="rail" style={cssVars({ "--width": route.width })}>
          <RouteMap ref={mapRef} route={route} box={{ width: route.width, height: MAP_HEIGHT }} streets={STREETS} passed={camera.passed} />
          <ol>
            {stops.map((stop, i) => (
              <TripStop
                key={stop.title}
                stop={stop}
                place={route.stops[i]}
                passed={i < camera.passed}
                fit={fit}
                tall={tall}
                far={camera.far}
                near={near}
                onChoose={() => player.goTo(i)}
              />
            ))}
          </ol>
        </div>
      </div>
      <TourControls className={styles.controls} chapters={stops} player={player} passed={camera.passed} texts={fit} onToggle={toggle} />
    </div>
  );
}
