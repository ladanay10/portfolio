"use client";

import { Button } from "@/components/ui/Button";
import { RESULT } from "./constants";
import { useCopy } from "./hooks/useCopy";
import { styles } from "./styles";

type Props = {
  text: string;
  /** What the button says before it is pressed. */
  label: string;
};

/** Copies `text`, and says on the button whether that worked. The new words roll in. */
export function CopyButton({ text, label }: Props) {
  const { state, copy } = useCopy(text);

  return (
    <Button className={styles.button} inverted={state !== "idle"} onClick={copy} data-state={state}>
      <span className={styles.labels} aria-live="polite">
        <span key={state} className={styles.label}>
          {state === "idle" ? label : RESULT[state]}
        </span>
      </span>
    </Button>
  );
}
