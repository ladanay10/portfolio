import { HEADING } from "./constants";
import { styles } from "./styles";

type Props = {
  items: readonly string[];
  /** One under another beside a preview, or in columns under a tour. */
  layout: "rows" | "columns";
};

/** What I did on a project: a quiet heading and one line per piece of work. */
export function WorkDone({ items, layout }: Props) {
  return (
    <>
      <h4 className={styles.heading({ layout })}>{HEADING}</h4>
      <ul className={styles.list({ layout })}>
        {items.map((entry) => (
          <li key={entry} className={styles.item({ layout })}>
            {entry}
          </li>
        ))}
      </ul>
    </>
  );
}
