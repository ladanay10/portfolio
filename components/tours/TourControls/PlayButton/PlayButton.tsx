import { cn } from "@/lib/css";
import { ACTIONS } from "./constants";
import { styles } from "./styles";

type Props = {
  playing: boolean;
  /** At the end of the tour the button plays it again. */
  ended: boolean;
  onClick: () => void;
  /** Where the button stands. */
  className?: string;
};

/** A round play, pause or play-again button. */
export function PlayButton({ playing, ended, onClick, className }: Props) {
  const action = playing ? "pause" : ended ? "again" : "play";

  return (
    <button type="button" className={cn(styles.play, className)} onClick={onClick} aria-label={ACTIONS[action].label} data-slot="play">
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        <path d={ACTIONS[action].icon} fill={action === "play" ? "currentColor" : undefined} />
      </svg>
    </button>
  );
}
