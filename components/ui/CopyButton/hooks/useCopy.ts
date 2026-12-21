import { useEffect, useState } from "react";
import { RESET_AFTER } from "../constants";

export type CopyState = "idle" | "copied" | "failed";

/** Copies `text` to the clipboard. The state says how it went, and returns to idle after a moment. */
export function useCopy(text: string) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), RESET_AFTER * 1000);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return { state, copy };
}
