"use client";

import { RouteMap } from "@/components/tours/RouteMap";
import { TourControls } from "@/components/tours/TourControls";
import { cssVars } from "@/lib/css";
import type { ScreenStop } from "@/types/tour";
import { BrowserWindow } from "./BrowserWindow";
import { useScreenTour } from "./hooks/useScreenTour";
import { styles } from "./styles";

type Props = {
  stops: readonly ScreenStop[];
  /** The tour's name for screen readers, and the colour of its route. */
  label: string;
  accent: string;
  /** What the window's badge says about the screens. */
  badge: string;
};

/*
 * A web product told on the same route as the DriveMate phones: the same streets, the same dot that drives from stop
 * to stop on its own, and the same chapters under it. Instead of a phone at every stop there is one browser window,
 * and it rides above the dot, tied to the route by a short line. Desktop pages are too detailed to read whole in a
 * window this size, so each one is shown whole for a moment, then the window moves in on the part that matters.
 */
export function ScreenTour({ stops, label, accent, badge }: Props) {
  const { fit, near, sceneRef, viewRef, winRef, screenRef, controlsRef, mapRef, player, geometry, screenHeight, passed, zoom, swipe, toggle } =
    useScreenTour(stops);
  const now = stops[player.current];
  const box = geometry && { width: geometry.width / geometry.u, height: geometry.height / geometry.u };

  return (
    <div
      ref={sceneRef}
      className={styles.scene}
      style={cssVars({ "--accent": accent, "--count": stops.length })}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div ref={viewRef} className={styles.view} data-slot="view">
        <RouteMap ref={mapRef} route={geometry?.route ?? null} box={box ?? undefined} passed={passed} stem />
        <BrowserWindow
          ref={winRef}
          screenRef={screenRef}
          stops={stops}
          badge={badge}
          current={player.current}
          close={zoom.close}
          fit={fit}
          screenHeight={screenHeight}
          eager={near}
          swipe={swipe}
          onZoom={zoom.toggle}
        />
      </div>

      <TourControls
        ref={controlsRef}
        className={styles.controls}
        chapters={stops}
        player={player}
        passed={passed}
        texts={fit}
        onToggle={toggle}
      />

      {!fit && (
        <div className={styles.now} aria-hidden="true">
          <h4 className={styles.nowTitle}>{now.title}</h4>
          <p className={styles.nowText}>{now.text}</p>
        </div>
      )}
    </div>
  );
}
