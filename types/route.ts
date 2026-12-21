/** A point on the map, in the tour's own unit. */
export type Point = readonly [x: number, y: number];

/** How a route is laid out: where the stops are and how the streets between them run. */
export type Layout = {
  /** Distance between stops, and the centre of the first phone. */
  step: number;
  first: number;
  /** Phone top edge and the height of the route beside it, for stops passed below and above. */
  below: { phone: number; route: number };
  above: { phone: number; route: number };
  /** Where the route turns, measured from the phone's centre. */
  turn: number;
  /** How much a horizontal street rises, and how far a vertical one leans. */
  rise: number;
  lean: number;
  tail: number;
};

/** A stop on the route: where the dot stops, and the top edge of the phone that belongs to it. */
export type RouteStop = { x: number; y: number; phone: number };

export type Route = {
  /** The SVG path through every stop. */
  d: string;
  stops: RouteStop[];
  /** Distance travelled at each stop. */
  marks: number[];
  width: number;
};
