import { useAnimationFrame } from "motion/react";
import { MAX_FRAME } from "@/constants/tour";
import type { TourPlayer } from "./useTourPlayer";

type Options = {
  player: TourPlayer;
  /** The tour is on screen: off screen nothing runs. */
  inView: boolean;
  /** A finger holds the tour: its clock waits. */
  held: () => boolean;
  /** One frame of the dot following the clock, and putting it back at the start. */
  follow: (seconds: number) => void;
  reset: () => void;
};

/** Runs a project tour frame by frame, and plays or pauses it; playing again from the end starts over. */
export function useTourLoop({ player, inView, held, follow, reset }: Options) {
  useAnimationFrame((_, delta) => {
    if (!inView) return;
    const seconds = Math.min(delta / 1000, MAX_FRAME);
    if (!held()) player.advance(seconds);
    follow(seconds);
  });

  function toggle() {
    if (player.toggle()) reset();
  }

  return toggle;
}
