import { TOUR_CROWDED } from "@/constants/media";
import { useMediaQuery } from "./useMediaQuery";

/** Whether a project tour fits the screen whole: then its route spans the page and only the dot moves. */
export function useTourFit() {
  return !useMediaQuery(TOUR_CROWDED);
}
