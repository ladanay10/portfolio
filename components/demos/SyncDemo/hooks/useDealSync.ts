import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AUTOPLAY_MS, STAGES, TRAVEL_MS } from "../constants";

/**
 * The deal's stage on the CRM side, and the stage the old product shows, which follows it after the wire. Until the
 * visitor chooses a stage, the deal moves on by itself while on screen.
 */
export function useDealSync() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.6 });
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [synced, setSynced] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (stage === synced) return;
    const timer = setTimeout(() => setSynced(stage), reduced ? 0 : TRAVEL_MS);
    return () => clearTimeout(timer);
  }, [reduced, stage, synced]);

  useEffect(() => {
    if (!inView || touched || reduced) return;
    const timer = setInterval(() => setStage((i) => (i + 1) % STAGES.length), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [inView, reduced, touched]);

  function choose(next: number) {
    setTouched(true);
    setStage(next);
  }

  return { rootRef, stage, synced, syncing: stage !== synced, choose };
}
