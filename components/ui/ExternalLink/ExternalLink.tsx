import type { ReactNode } from "react";
import { styles } from "./styles";

type Props = {
  href: string;
  children: ReactNode;
};

/** A text link that opens in a new tab. */
export function ExternalLink({ href, children }: Props) {
  return (
    <a className={styles.link} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
