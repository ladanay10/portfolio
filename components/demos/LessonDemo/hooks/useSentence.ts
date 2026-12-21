import { useInView, type PanInfo } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ANSWER, DROP_SLACK, INTRO_MS, TILES } from "../constants";
import { sentenceState } from "../helpers";

/**
 * The words on the line and in the bank. Until the visitor touches anything, the demo places the first words itself
 * once it is on screen.
 */
export function useSentence() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.6 });
  const reduced = useReducedMotion();
  const [placed, setPlaced] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched || reduced) return;
    const timers = INTRO_MS.map((ms, i) => setTimeout(() => setPlaced(ANSWER.slice(0, i + 1)), ms));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduced, touched]);

  const state = sentenceState(placed);
  const bank = TILES.filter((word) => !placed.includes(word));

  function put(word: string) {
    setTouched(true);
    setPlaced((words) => (words.includes(word) || words.length === ANSWER.length ? words : [...words, word]));
  }

  function takeBack(word: string) {
    setTouched(true);
    setPlaced((words) => words.filter((w) => w !== word));
  }

  /** A word dropped on the line goes on it; dropped anywhere else, it goes back to the bank. */
  function drop(word: string, info: PanInfo) {
    const box = lineRef.current?.getBoundingClientRect();
    if (!box) return;
    /* info.point is in page coordinates. */
    const y = info.point.y - window.scrollY;
    if (y > box.top - DROP_SLACK && y < box.bottom + DROP_SLACK) put(word);
    else takeBack(word);
  }

  function clear() {
    setTouched(true);
    setPlaced([]);
  }

  return { rootRef, lineRef, reduced, placed, bank, state, put, takeBack, drop, clear };
}
