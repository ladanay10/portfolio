"use client";

import { AccountsTable } from "./AccountsTable";
import { STAGES } from "./constants";
import { DealCard } from "./DealCard";
import { useDealSync } from "./hooks/useDealSync";
import { SyncWire } from "./SyncWire";
import { styles } from "./styles";

/** Change the stage on the HubSpot side; the old product's table follows. */
export function SyncDemo() {
  const { rootRef, stage, synced, syncing, choose } = useDealSync();

  return (
    <div ref={rootRef} className={styles.sync}>
      <DealCard stage={stage} onChoose={choose} />
      <SyncWire syncing={syncing} />
      <AccountsTable status={STAGES[synced]} />
    </div>
  );
}
