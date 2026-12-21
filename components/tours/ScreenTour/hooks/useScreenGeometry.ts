import { useCallback, useEffect, useLayoutEffect, useState, type RefObject } from "react";
import { plan } from "@/lib/route";
import { STRIP } from "../constants";
import { routeLayout, sameGeometry, stopPositions } from "../helpers/geometry";
import type { Geometry } from "../types";

type Options = {
  sceneRef: RefObject<HTMLDivElement | null>;
  viewRef: RefObject<HTMLDivElement | null>;
  winRef: RefObject<HTMLElement | null>;
  screenRef: RefObject<HTMLDivElement | null>;
  controlsRef: RefObject<HTMLDivElement | null>;
  barsRef: RefObject<(HTMLSpanElement | null)[]>;
  fit: boolean;
  count: number;
};

/**
 * Measures the tour on the page. The stops stand over their chapters, so the route is drawn from where the
 * chapters are rather than set in advance. Measured again whenever the view, the screen or a chapter resizes.
 */
export function useScreenGeometry({ sceneRef, viewRef, winRef, screenRef, controlsRef, barsRef, fit, count }: Options) {
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const [screenHeight, setScreenHeight] = useState(0);

  const measure = useCallback(() => {
    const area = viewRef.current;
    const frame = winRef.current;
    if (!area || !frame) return;
    /* On a computer the window is as tall as fits above the chapters, so the stylesheet needs their height. */
    if (controlsRef.current) sceneRef.current?.style.setProperty("--below", `${controlsRef.current.offsetHeight}px`);
    const width = area.clientWidth;
    const height = area.clientHeight;
    const bottom = frame.offsetTop + frame.offsetHeight;
    const u = (height - bottom) / STRIP;
    if (!(u > 0)) return;
    const xs = stopPositions(barsRef.current, area.getBoundingClientRect().left, u, width, fit, count);
    const top = bottom / u;
    setGeometry((was) => (was && sameGeometry(was, width, height, u, xs) ? was : { width, height, u, top, route: plan(routeLayout(xs, top), count) }));
  }, [barsRef, controlsRef, count, fit, sceneRef, viewRef, winRef]);

  useLayoutEffect(measure, [measure]);

  useEffect(() => {
    const view = viewRef.current;
    const screen = screenRef.current;
    if (!view || !screen) return;
    const observer = new ResizeObserver(() => {
      setScreenHeight(screen.clientHeight);
      measure();
    });
    observer.observe(view);
    observer.observe(screen);
    for (const bar of barsRef.current) if (bar) observer.observe(bar);
    return () => observer.disconnect();
  }, [barsRef, measure, screenRef, viewRef]);

  return { geometry, screenHeight };
}
