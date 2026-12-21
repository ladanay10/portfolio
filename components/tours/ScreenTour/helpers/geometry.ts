import type { Layout } from "@/types/route";
import { ALONG, LANES, STREETS } from "../constants";
import type { Geometry } from "../types";

/**
 * Where the stops stand, in units from the view's left edge: over their chapters' bars, as far along them as the
 * DriveMate phones stand in theirs on a computer, in the middle elsewhere. Chapters beside the window rather than
 * under it share out the window's width instead.
 */
export function stopPositions(bars: readonly (HTMLElement | null)[], left: number, u: number, width: number, fit: boolean, count: number) {
  const xs = bars.map((bar) => {
    const box = bar?.getBoundingClientRect();
    return box ? (box.left - left + box.width * (fit ? ALONG : 0.5)) / u : -1;
  });
  if (xs.some((x) => x < 0 || x > width / u)) return Array.from({ length: count }, (_, i) => (((i + 0.5) / count) * width) / u);
  return xs;
}

/** The route through the stops at `xs`, with its lanes just under the window's bottom edge, `top`. */
export function routeLayout(xs: readonly number[], top: number): Layout {
  const last = xs.length - 1;
  const step = (xs[last] - xs[0]) / last;
  return {
    step,
    first: xs[0],
    below: { phone: 0, route: top + LANES.below },
    above: { phone: 0, route: top + LANES.above },
    turn: step / 2,
    rise: STREETS.rise,
    lean: STREETS.lean,
    tail: 0,
  };
}

/** Whether a new measurement draws the same route as `was`: then it is kept, and nothing redraws. */
export function sameGeometry(was: Geometry, width: number, height: number, u: number, xs: readonly number[]) {
  const last = xs.length - 1;
  return (
    was.width === width &&
    was.height === height &&
    Math.abs(was.u - u) < 0.01 &&
    Math.abs(was.route.stops[0].x - xs[0]) < 0.05 &&
    Math.abs(was.route.stops[last].x - xs[last]) < 0.05
  );
}
