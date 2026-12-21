import { FOLLOW } from "@/constants/tour";
import { clamp } from "./math";

type Step = {
  seconds: number;
  reduced: boolean;
  /** Closer than this it is there. */
  closeEnough: number;
  /** The most it moves in this frame. */
  limit?: number;
};

/** One frame of `value` closing in on `target`: quickly at first, then slower. With reduced motion it is there at once. */
export function approach(value: number, target: number, { seconds, reduced, closeEnough, limit = Infinity }: Step) {
  const gap = target - value;
  if (Math.abs(gap) < closeEnough) return target;
  const share = reduced ? 1 : 1 - Math.exp(-FOLLOW * seconds);
  return value + clamp(gap * share, -limit, limit);
}
