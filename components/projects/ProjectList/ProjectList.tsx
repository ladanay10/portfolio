import Image from "next/image";
import { cssVars } from "@/lib/css";
import type { CaseProject } from "@/types/project";
import { COVER_SIZES } from "./constants";
import { styles } from "./styles";

type Props = {
  projects: readonly Pick<CaseProject, "id" | "name" | "kind" | "accent" | "cover">[];
  /** The list's name for screen readers. */
  label: string;
};

/**
 * The projects below, side by side: a screen of each under a bar in its route's colour, then its name and what it
 * is. Each card links to the project's article.
 */
export function ProjectList({ projects, label }: Props) {
  return (
    <ul className={styles.list} aria-label={label}>
      {projects.map((project) => (
        <li key={project.id}>
          <a href={`#${project.id}`} className={styles.card} style={cssVars({ "--accent": project.accent })}>
            <span className={styles.cover} data-slot="cover">
              <span className={styles.screen({ shape: project.cover.shape })}>
                <Image src={project.cover.src} alt="" fill sizes={COVER_SIZES[project.cover.shape]} className={styles.image} />
              </span>
            </span>
            <span className={styles.name}>{project.name}</span>
            <span className={styles.kind}>{project.kind}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
