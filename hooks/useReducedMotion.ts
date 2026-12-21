import { REDUCED_MOTION } from "@/constants/media";
import { useMediaQuery } from "./useMediaQuery";

/** Whether the visitor asked for less motion: `false` on the server, live afterwards. */
export function useReducedMotion() {
  return useMediaQuery(REDUCED_MOTION);
}
