"use client";

import { LayoutGroup } from "motion/react";
import { ANSWER, MESSAGES, PHRASE, TASK } from "./constants";
import { useSentence } from "./hooks/useSentence";
import { WordTile } from "./WordTile";
import { styles } from "./styles";

/** Build the sentence by tapping or dragging words. It places the first two itself to show how. */
export function LessonDemo() {
  const { rootRef, lineRef, reduced, placed, bank, state, put, takeBack, drop, clear } = useSentence();
  const done = state === "correct";

  return (
    <div ref={rootRef} className={styles.lesson}>
      <div className={styles.progress} role="img" aria-label={`${placed.length} of ${ANSWER.length} words placed`}>
        <span className={styles.progressBar} style={{ scale: `${placed.length / ANSWER.length} 1` }} />
      </div>
      <p className={styles.task}>{TASK}</p>
      <p className={styles.phrase} lang="uk">
        {PHRASE}
      </p>
      <LayoutGroup>
        <div ref={lineRef} className={styles.line} data-slot="line" data-state={state}>
          {placed.map((word) => (
            <WordTile key={word} word={word} locked={done} correct={done} reduced={reduced} onTap={() => takeBack(word)} onDrop={drop} />
          ))}
        </div>
        <div className={styles.bank}>
          {bank.map((word) => (
            <WordTile key={word} word={word} locked={done} correct={false} reduced={reduced} onTap={() => put(word)} onDrop={drop} />
          ))}
        </div>
      </LayoutGroup>
      <div className={styles.result} data-slot="result" data-state={state} aria-live="polite">
        <span>{MESSAGES[state]}</span>
        {placed.length > 0 && (
          <button type="button" className={styles.restart} onClick={clear}>
            Start over
          </button>
        )}
      </div>
    </div>
  );
}
