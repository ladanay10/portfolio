import { cssVars } from "@/lib/css";
import { TRAVEL_MS } from "../constants";
import { styles } from "./styles";

/** The connection: a line down the middle with the change travelling along it. */
export function SyncWire({ syncing }: { syncing: boolean }) {
  return (
    <div className={styles.wire} data-syncing={syncing} style={cssVars({ "--travel": `${TRAVEL_MS}ms` })}>
      <span className={styles.pulse} />
      <p className={styles.status} aria-live="polite">
        {syncing ? "Syncing" : "In sync"}
      </p>
    </div>
  );
}
