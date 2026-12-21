import { ARRIVING } from "@/constants/tour";
import type { Layout, Point, Route } from "@/types/route";

/*
 * The route the project tours drive along: streets between stops, passed alternately below and above, the way the
 * DriveMate phones and the platforms' windows share one look. Everything is in the tour's own unit.
 */
export function plan(layout: Layout, count: number): Route {
  const { step, first, turn, rise, lean } = layout;
  const corners: Point[] = [[3, layout.below.route + rise / 2]];
  const stops: Route["stops"] = [];
  for (let i = 0; i < count; i++) {
    const x = first + i * step;
    const side = i % 2 ? layout.above : layout.below;
    stops.push({ x, y: side.route, phone: side.phone });
    if (i === count - 1) {
      corners.push([x, side.route]);
      break;
    }
    const next = i % 2 ? layout.below : layout.above;
    const bend = x + turn + (i % 2 ? 0 : lean);
    corners.push([bend, side.route - (rise * turn) / step]);
    corners.push([bend + (i % 2 ? lean : -lean), next.route + (rise * (step - turn)) / step]);
  }
  const d = corners.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(3)} ${y.toFixed(3)}`).join("");
  /*
   * Stop i lies on the street from corner 2i to corner 2i + 1. A street leans, so the stop takes the street's height
   * where it passes: then its marker sits exactly where the dot stops.
   */
  stops.forEach((stop, i) => {
    const [ax, ay] = corners[2 * i];
    const [bx, by] = corners[2 * i + 1];
    stop.y = ay + ((by - ay) * (stop.x - ax)) / (bx - ax);
  });
  /* Distance travelled at each stop. */
  const marks = stops.map((stop, i) => {
    let length = Math.hypot(stop.x - corners[2 * i][0], stop.y - corners[2 * i][1]);
    for (let k = 1; k <= 2 * i; k++) length += Math.hypot(corners[k][0] - corners[k - 1][0], corners[k][1] - corners[k - 1][1]);
    return length;
  });
  return { d, stops, marks, width: first + (count - 1) * step + layout.tail };
}

/** Where the dot is after `leg` legs: 0 is the first stop, 1 the second, and -1 the start of the route. */
export function drive({ stops, marks }: Route, leg: number) {
  const i = Math.min(Math.floor(leg), stops.length - 2);
  const f = leg - i;
  /* Pulls away from one stop and brakes before the next. */
  const eased = f * f * (3 - 2 * f);
  const between = (from: number, to: number) => from + (to - from) * eased;
  return {
    travelled: between(i < 0 ? 0 : marks[i], marks[i + 1]),
    /* The same trip measured straight from phone to phone. */
    centre: between(stops[Math.max(i, 0)].x, stops[i + 1].x),
  };
}

/** How many stops the dot has reached after `travelled`. */
export function passedStops(route: Route, travelled: number) {
  return route.marks.filter((mark) => mark <= travelled + ARRIVING).length;
}
