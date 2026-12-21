import { motion, type PanInfo } from "motion/react";
import { LIFT, SPRING } from "../constants";
import { styles } from "./styles";

type Props = {
  word: string;
  /** The sentence is right: no word moves any more. */
  locked: boolean;
  /** The word is part of the right sentence: it turns yellow. */
  correct: boolean;
  reduced: boolean;
  onTap: () => void;
  onDrop: (word: string, info: PanInfo) => void;
};

/** A word to tap or drag between the bank and the line. It flies between them, as in the app. */
export function WordTile({ word, locked, correct, reduced, onTap, onDrop }: Props) {
  return (
    <motion.button
      type="button"
      layoutId={reduced ? undefined : `tile-${word}`}
      className={styles.tile}
      data-slot="tile"
      data-correct={correct}
      drag={!reduced && !locked}
      dragSnapToOrigin
      dragMomentum={false}
      whileDrag={LIFT}
      onDragEnd={(_, info) => onDrop(word, info)}
      onTap={onTap}
      onKeyDown={(event) => {
        if (event.key === " ") {
          event.preventDefault();
          onTap();
        }
      }}
      disabled={locked}
      transition={SPRING}
    >
      {word}
    </motion.button>
  );
}
