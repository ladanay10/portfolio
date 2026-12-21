import type { Route } from "@/types/route";

/** The tour as measured on the page: the view's size, the unit, the window's bottom edge in units, and the route. */
export type Geometry = {
  width: number;
  height: number;
  u: number;
  top: number;
  route: Route;
};
