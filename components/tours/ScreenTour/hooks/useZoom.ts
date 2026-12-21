import { useEffect, useRef, useState } from "react";
import { WHOLE } from "../constants";

type Options = {
  current: number;
  /** The stop's screen has a part to move in on. */
  focused: boolean;
  inView: boolean;
  reduced: boolean;
  runs: boolean;
};

/**
 * Each screen is first shown whole, then the window moves in on the part that matters. The visitor can ask for the
 * whole page back, or to move in at once. With reduced motion the window shows the important part straight away.
 */
export function useZoom({ current, focused, inView, reduced, runs }: Options) {
  /* The stop whose screen the window has moved in on, and the stop whose whole screen the visitor asked to see. */
  const [closeFor, setCloseFor] = useState(-1);
  const [wholeFor, setWholeFor] = useState(-1);
  const playingRef = useRef(runs);

  useEffect(() => {
    playingRef.current = runs;
  }, [runs]);

  useEffect(() => {
    if (reduced || !inView || closeFor === current) return;
    const timer = setTimeout(() => setCloseFor(current), (playingRef.current ? WHOLE.playing : WHOLE.chosen) * 1000);
    return () => clearTimeout(timer);
  }, [closeFor, current, inView, reduced]);

  const close = focused && (reduced || closeFor === current) && wholeFor !== current;

  /** Whole page, or back in on the important part. */
  function toggle() {
    setWholeFor(close ? current : -1);
    if (!close) setCloseFor(current);
  }

  return { close, toggle };
}
