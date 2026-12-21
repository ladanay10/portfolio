import { clamp } from "@/lib/math";
import type { Rect, ScreenStop } from "@/types/tour";
import { PIXEL_RATIO, ZOOM_MAX } from "../constants";

/** A screen's width over its height: the window takes the same shape. */
export function shape(stop: ScreenStop) {
  return stop.screen.width / stop.screen.height;
}

/**
 * Moves the window in on `rect`, without showing past the edges of the screen. It goes no closer than `most`, so a
 * big window shows more around the important part and a small one shows just that part.
 */
export function zoom([x, y, width, height]: Rect, most: number) {
  const k = clamp(Math.min(1 / width, 1 / height), 1, Math.max(1, most));
  const left = clamp(0.5 - (x + width / 2) * k, 1 - k, 0);
  const top = clamp(0.5 - (y + height / 2) * k, 1 - k, 0);
  return `translate(${(left * 100).toFixed(2)}%, ${(top * 100).toFixed(2)}%) scale(${k.toFixed(3)})`;
}

/** The transform that moves in on a stop's important part; none for a screen that is shown whole. */
export function zoomOn(stop: ScreenStop, fit: boolean, screenHeight: number) {
  if (!stop.focus) return undefined;
  const most = screenHeight ? (ZOOM_MAX * stop.screen.height) / PIXEL_RATIO / screenHeight : Infinity;
  return zoom(fit ? stop.focus.wide : stop.focus.narrow, most);
}
