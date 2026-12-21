import { useInView } from "motion/react";
import type { RefObject } from "react";

/** A tour plays while half of it is on screen, and starts loading its screens well before it gets there. */
export function useTourVisibility(ref: RefObject<Element | null>) {
  const inView = useInView(ref, { amount: 0.5 });
  /* Native lazy loading skips screens that are clipped or far to the side, so the whole set loads on approach. */
  const near = useInView(ref, { once: true, margin: "1200px 0px" });
  return { inView, near };
}
