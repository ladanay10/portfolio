"use client";

import { useRef } from "react";
import { cssVars } from "@/lib/css";
import { splitWords } from "./helpers";
import { useLetterWeights } from "./hooks/useLetterWeights";
import { styles } from "./styles";

type Props = {
  text: string;
  /** Font weight at rest, and right under the cursor. */
  rest: number;
  peak: number;
  /** Position of the first letter in a longer entrance wave. */
  offset?: number;
  /** Letters grow from hairline to `rest` on load. */
  entrance?: boolean;
};

/** Text whose letters gain weight as the cursor gets near. Screen readers get the plain string. */
export function WeightText({ text, rest, peak, offset = 0, entrance = false }: Props) {
  const rootRef = useRef<HTMLSpanElement>(null);
  useLetterWeights(rootRef, rest, peak);

  return (
    <span ref={rootRef} className={styles.text} data-entrance={entrance} style={{ fontWeight: rest }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {splitWords(text).map(({ word, start }, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className={styles.word}>
              {Array.from(word, (letter, i) => (
                <span key={i} data-letter className={styles.letter} style={cssVars({ "--i": offset + start + i })}>
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
