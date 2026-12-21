import { cn } from "@/lib/css";
import { ACCOUNTS, DEAL } from "../constants";
import { COLUMNS, styles } from "./styles";

/** The old product, kept old on purpose. The deal's row flashes whenever its status changes. */
export function AccountsTable({ status }: { status: string }) {
  const rows = [ACCOUNTS.above, { ...DEAL, status }, ACCOUNTS.below];

  return (
    <div className={styles.legacy}>
      <p className={styles.bar}>Accounts</p>
      <table className={styles.table}>
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th key={column.label} scope="col" className={cn(styles.cell, styles.head, column.width)}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const isDeal = row.id === DEAL.id;
            return (
              <tr
                key={isDeal ? `${row.id}-${status}` : row.id}
                className={isDeal ? styles.changed : undefined}
                data-slot={isDeal ? "changed" : undefined}
              >
                {[row.id, row.name, row.status].map((value, i) => (
                  <td key={i} className={styles.cell}>
                    {value}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
