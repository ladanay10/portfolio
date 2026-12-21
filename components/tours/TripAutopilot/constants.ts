import type { Layout } from "@/types/route";

/** Phones and portrait tablets: the text goes under each phone, and the camera stays with the phones. */
export const TALL = "(max-width: 760px), (max-aspect-ratio: 1/1)";

/**
 * The route in its three layouts. On a computer it fits the page whole: the stylesheet makes 275 units (five
 * steps) as wide as the page. Wide, the text stands beside each phone; tall, under it.
 */
export const LAYOUT = {
  fit: { step: 55, first: 18, below: { phone: 7.5, route: 90.5 }, above: { phone: 7.5, route: 2.8 }, turn: 27.5, rise: 1.2, lean: 2, tail: 37 },
  wide: { step: 84, first: 30, below: { phone: 4, route: 83 }, above: { phone: 28, route: 14 }, turn: 61, rise: 4, lean: 3.5, tail: 64 },
  tall: { step: 54, first: 27, below: { phone: 9, route: 69.5 }, above: { phone: 9, route: 5 }, turn: 27, rise: 1.5, lean: 2.5, tail: 27 },
} as const satisfies Record<string, Layout>;

/** The map is 100 units high; its streets reach past it above and below. */
export const MAP_HEIGHT = 100;
export const STREETS = { y: -90, height: 280 } as const;

/** Seconds the dot waits at each stop. */
export const STAY = 3;

/** The dot's top speed in legs per second, with the camera close and pulled all the way back. */
export const TOP_SPEED = { close: 1.7, back: 3.4 } as const;
/** Closer than this, in legs, the dot is where it has to be. */
export const CLOSE_ENOUGH = 0.05;

/** The camera stays close while the dot is less than this behind, in legs. */
export const LAG_FREE = 0.6;
/** How many more legs behind the dot has to fall for the camera to pull all the way back. */
export const FAR_BEHIND = 1;
/** How fast the camera pulls back and closes in again, per second, and when it has settled. */
export const PULL = { out: 9, in: 4 } as const;
export const SETTLED = 0.05;
/** Pulled back, the phones are lit and only the stops' names are left: from this far, until it closes in past `leave`. */
export const FAR = { enter: 0.35, leave: 0.2 } as const;

/** How much the camera zooms out when pulled all the way back, on wide and tall screens. */
export const ZOOM_OUT = { wide: 0.45, tall: 0.42 } as const;
/** Where the dot stands across the view, wide and tall. */
export const ANCHOR = { wide: 0.46, tall: 0.5 } as const;
/** Pulled back, the camera looks ahead by up to this share of the view. */
export const LOOK_AHEAD = 0.3;

/** A drag: its length for one stop, in view widths, how far it goes before the dot follows, and before letting go turns the stop. */
export const DRAG = { stop: 0.8, start: 0.03, turn: 0.12 } as const;
