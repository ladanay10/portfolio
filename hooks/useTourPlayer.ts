import { useRef, useState } from "react";
import { TRAVEL } from "@/constants/tour";

type Options = {
  count: number;
  /** Seconds the dot waits at each stop. */
  stay: number;
  reduced: boolean;
};

/**
 * The project tours' clock, like a video player's: it plays through the stops on its own, choosing a stop pauses
 * it there, and at the end play starts again from the first stop. Where the dot has to be is `targetRef`, in legs:
 * -1 is the start of the route, 0 the first stop. With reduced motion nothing plays.
 */
export function useTourPlayer({ count, stay, reduced }: Options) {
  const chapter = TRAVEL + stay;
  const last = count - 1;
  const [playing, setPlaying] = useState(true);
  const [current, setCurrent] = useState(0);
  /* Seconds since the start of the trip, the way a video player counts them. */
  const clockRef = useRef(0);
  const targetRef = useRef(-1);
  /* The chapters' bars: the current one fills as its time passes. */
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const runs = playing && !reduced;
  const ended = !playing && current === last;

  /** Moves the clock on by one frame while it plays. */
  function advance(seconds: number) {
    if (!runs) return;
    clockRef.current = Math.min(clockRef.current + seconds, chapter * count);
    const stop = Math.min(Math.floor(clockRef.current / chapter), last);
    const time = clockRef.current - stop * chapter;
    targetRef.current = stop - 1 + Math.min(time / TRAVEL, 1);
    setCurrent(stop);
    barsRef.current[stop]?.style.setProperty("--done", String(time / chapter));
    if (clockRef.current === chapter * count) setPlaying(false);
  }

  /** Choosing a stop stops the autoplay there. */
  function goTo(stop: number) {
    clockRef.current = stop * chapter + TRAVEL;
    targetRef.current = stop;
    setCurrent(stop);
    setPlaying(false);
  }

  /** Plays or pauses. At the end it plays again from the start and returns true, so the tour puts its dot back. */
  function toggle() {
    if (ended) {
      clockRef.current = 0;
      targetRef.current = -1;
      setCurrent(0);
    }
    setPlaying(!playing);
    return ended;
  }

  return { current, last, playing, runs, ended, reduced, targetRef, barsRef, advance, goTo, toggle };
}

export type TourPlayer = ReturnType<typeof useTourPlayer>;
