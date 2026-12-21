import type { Ref } from "react";
import type { TourPlayer } from "@/hooks/useTourPlayer";
import { cn } from "@/lib/css";
import { chapterState } from "./helpers";
import { PlayButton } from "./PlayButton";
import { styles } from "./styles";

type Props = {
  ref?: Ref<HTMLDivElement>;
  /** The tour's own layout for the row: its height, padding and gap. */
  className: string;
  chapters: readonly { title: string; text: string }[];
  player: TourPlayer;
  /** How many stops the dot has reached. */
  passed: number;
  /** Whether each chapter carries its text, or the tour tells it elsewhere. */
  texts: boolean;
  onToggle: () => void;
};

/**
 * Like a video's chapters: a play button and one chapter per stop, with a bar that fills while the dot is there.
 * On a computer the chapters stand in columns under the route, each with its text.
 */
export function TourControls({ ref, className, chapters, player, passed, texts, onToggle }: Props) {
  const { current, runs, barsRef } = player;

  return (
    <div ref={ref} className={cn(styles.controls, className)} data-slot="controls">
      {!player.reduced && <PlayButton className={styles.playSpot} playing={player.playing} ended={player.ended} onClick={onToggle} />}
      <ol className={styles.list}>
        {chapters.map((chapter, i) => (
          <li key={chapter.title} className={styles.chapter}>
            <button
              type="button"
              className={styles.button}
              onClick={() => player.goTo(i)}
              data-passed={i < passed}
              aria-current={i === current ? "step" : undefined}
            >
              <span className={styles.name} data-slot="name">
                {chapter.title}
              </span>
              <span
                ref={(element) => {
                  barsRef.current[i] = element;
                }}
                className={styles.bar}
                data-state={chapterState(i, current, runs)}
              />
            </button>
            {texts && <p className={styles.text}>{chapter.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
