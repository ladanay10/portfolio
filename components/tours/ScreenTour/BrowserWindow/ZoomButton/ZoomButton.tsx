import { ACTIONS } from "./constants";
import { styles } from "./styles";

type Props = {
  /** The window has moved in: the button shows the whole page. */
  close: boolean;
  onClick: () => void;
};

/** In the window's title bar: the whole page, or back in on the part that matters. */
export function ZoomButton({ close, onClick }: Props) {
  const action = ACTIONS[close ? "close" : "whole"];

  return (
    <button type="button" className={styles.button} onClick={onClick} aria-label={action.label}>
      <svg className={styles.icon} viewBox="0 0 20 20" aria-hidden="true">
        <path d={action.icon} />
      </svg>
      <span className={styles.label}>{action.text}</span>
    </button>
  );
}
