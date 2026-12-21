/** One tile of the streets, in route units: main streets and lanes, slightly tilted like streets on the app's map. */
export const STREET_TILE = {
  width: 42,
  height: 35,
  tilt: -3,
  main: { d: "M0 6H42M0 22H42M9 0V35M30 0V35", stroke: "#1b1b1b", width: 0.5 },
  lanes: { d: "M0 14H30M19 14V35M30 29H42M36 0V22", stroke: "#131313", width: 0.35 },
} as const;

/** How far the streets reach past both ends of the route, in route units. */
export const OVERHANG = 200;

/** Radii, in route units: a stop's marker, and the dot with its pulsing halo. */
export const RADIUS = { marker: 1.15, dot: 1.2, halo: 3.6 } as const;
