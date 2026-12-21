import { SECTION } from "@/constants/sections";
import { person } from "@/content/person";
import { NAV } from "./constants";
import { styles } from "./styles";

export function Header() {
  return (
    <header className={styles.header}>
      <a href={`#${SECTION.top}`} className={styles.name}>
        {person.name}
      </a>
      <nav className={styles.nav} aria-label="Page">
        {NAV.map((link) => (
          <a key={link.id} href={`#${link.id}`} className={styles.link}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
