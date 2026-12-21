import { HEADING } from "./constants";
import { styles } from "./styles";

type Props = {
  items: readonly string[];
};

/** What I did on a project: a quiet heading, then one line per piece of work in columns, one per chapter. */
export function WorkDone({ items }: Props) {
  return (
    <>
      <h4 className={styles.heading}>{HEADING}</h4>
      <ul className={styles.list}>
        {items.map((entry) => (
          <li key={entry} className={styles.item}>
            {entry}
          </li>
        ))}
      </ul>
    </>
  );
}
