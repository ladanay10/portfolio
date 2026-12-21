import { clamp } from "@/lib/math";
import { approach } from "@/lib/motion";
import { drive } from "@/lib/route";
import type { Route } from "@/types/route";
import { ANCHOR, CLOSE_ENOUGH, FAR_BEHIND, LAG_FREE, LOOK_AHEAD, PULL, SETTLED, TOP_SPEED, ZOOM_OUT } from "./constants";

type Motion = { seconds: number; fit: boolean; reduced: boolean };

/** Where the dot is one frame later: closing in on `target`, no faster than its top speed, which rises as the camera pulls back. */
export function nextLeg({ leg, target, back, seconds, fit, reduced }: Motion & { leg: number; target: number; back: number }) {
  const limit = reduced ? Infinity : (TOP_SPEED.close + (TOP_SPEED.back - TOP_SPEED.close) * (fit ? 1 : back)) * seconds;
  return approach(leg, target, { seconds, reduced, closeEnough: CLOSE_ENOUGH, limit });
}

/** How far the camera is pulled back one frame later: out quickly while the dot lags `gap` legs behind, in slowly. */
export function nextBack({ gap, back, seconds, fit, reduced }: Motion & { gap: number; back: number }) {
  const pull = (reduced || fit ? 0 : clamp((Math.abs(gap) - LAG_FREE) / FAR_BEHIND, 0, 1)) - back;
  return Math.abs(pull) < SETTLED ? back + pull : back + pull * (1 - Math.exp(-(pull > 0 ? PULL.out : PULL.in) * seconds));
}

type Shot = {
  route: Route;
  /** The dot's position along the route, and the same trip measured from phone to phone. */
  dotX: number;
  centre: number;
  target: number;
  back: number;
  railWidth: number;
  viewWidth: number;
  tall: boolean;
};

/** How far the camera moves the rail and how much it zooms out, for the dot at `dotX`. */
export function cameraShot({ route, dotX, centre, target, back, railWidth, viewWidth, tall }: Shot) {
  const zoom = 1 - back * (tall ? ZOOM_OUT.tall : ZOOM_OUT.wide);
  /* On narrow screens the camera stays with the phones, otherwise two of them are cut in half between stops. */
  const close = tall ? centre : dotX;
  /* Pulled back, it looks ahead to where the dot is going, as far as the dot itself stays in view. */
  const reach = ((viewWidth / zoom) * LOOK_AHEAD * route.width) / railWidth;
  const focus = close + back * clamp(drive(route, target).centre - close, -reach, reach);
  const camera = (focus / route.width) * railWidth * zoom - viewWidth * (tall ? ANCHOR.tall : ANCHOR.wide);
  /* On narrow screens the camera may look past both ends of the route, so the first and the last phone stand in the middle too. */
  const middle = (stop: number) => (drive(route, stop).centre / route.width) * railWidth * zoom - viewWidth / 2;
  const end = Math.max(0, railWidth * zoom - viewWidth);
  const x = tall ? clamp(camera, Math.min(0, middle(0)), Math.max(end, middle(route.stops.length - 1))) : clamp(camera, 0, end);
  return { x, zoom };
}
