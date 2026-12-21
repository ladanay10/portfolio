/** Seconds the dot takes from one stop to the next. */
export const TRAVEL = 1.3;

/** A stop counts as reached when the dot is this close to it, in route units. */
export const ARRIVING = 6;

/** How fast the dot closes in on where it has to be, per second. */
export const FOLLOW = 10;

/** The longest step a tour takes in one frame, in seconds: after a stalled frame it goes on instead of jumping. */
export const MAX_FRAME = 0.05;
