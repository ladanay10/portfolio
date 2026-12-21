import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { REACH } from "../constants";
import { weightAt } from "../helpers";

/** The letters (`[data-letter]`) inside `rootRef` gain weight as the mouse gets near. Off with reduced motion. */
export function useLetterWeights(rootRef: RefObject<HTMLElement | null>, rest: number, peak: number) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reduced) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-letter]"));
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const reach = letters[0].offsetHeight * REACH;
        const area = el.getBoundingClientRect();
        const away =
          event.clientY < area.top - reach ||
          event.clientY > area.bottom + reach ||
          event.clientX < area.left - reach ||
          event.clientX > area.right + reach;
        /* Every letter is measured first and only then restyled, so the page lays out once. */
        const weights = letters.map((letter) => {
          if (away) return rest;
          const box = letter.getBoundingClientRect();
          const distance = Math.hypot(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2));
          return weightAt(distance, reach, rest, peak);
        });
        letters.forEach((letter, i) => {
          letter.style.fontWeight = String(Math.round(weights[i]));
        });
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [peak, reduced, rest, rootRef]);
}
