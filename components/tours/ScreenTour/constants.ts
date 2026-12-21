import { TRAVEL } from "@/constants/tour";

/** Seconds the dot waits at each stop: long enough to look at a page. */
export const STAY = 5.2;

/** Seconds a screen is shown whole before the window moves in: after the dot arrives while playing, after a click when paused. */
export const WHOLE = { playing: TRAVEL + 0.3, chosen: 0.6 } as const;

/** The strip under the window, in units: the route's two lanes, and the strip's whole height (the stylesheet's --strip). */
export const LANES = { above: 3.4, below: 9.4 } as const;
export const STRIP = 13;

/** How the route's streets rise and lean, in units. */
export const STREETS = { rise: 1.2, lean: 2 } as const;

/** Where a stop stands along its chapter on a computer: as far in as the DriveMate phones stand in theirs. */
export const ALONG = 18 / 55;

/** Closer than this, in legs, the dot is where it has to be. */
export const CLOSE_ENOUGH = 0.02;

/** The screens were taken at twice their size. The window moves in no closer than their own size, plus a little. */
export const PIXEL_RATIO = 2;
export const ZOOM_MAX = 1.05;

/** A sideways swipe longer than this, in pixels, turns the stop. */
export const SWIPE = 40;
