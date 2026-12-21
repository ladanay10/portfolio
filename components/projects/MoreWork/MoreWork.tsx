import { TechList } from "@/components/ui/TechList";
import type { SmallProject } from "@/types/project";
import { styles } from "./styles";

type Props = {
  title: string;
  projects: readonly SmallProject[];
};

/** Smaller projects in two columns, a sentence and a row of technologies each. */
export function MoreWork({ title, projects }: Props) {
  return (
    <div>
      <h3 className={styles.heading}>{title}</h3>
      <ul className={styles.list}>
        {projects.map((project) => (
          <li key={project.name} className={styles.project}>
            <h4 className={styles.name}>{project.name}</h4>
            <p className={styles.text}>{project.text}</p>
            <TechList className={styles.tech} items={project.tech} />
          </li>
        ))}
      </ul>
    </div>
  );
}
