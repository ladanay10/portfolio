import { TechList } from "@/components/ui/TechList";
import type { ProjectIntro } from "@/types/project";
import { styles } from "./styles";

type Props = {
  project: ProjectIntro;
  /** A longer name, set smaller so it takes two lines rather than three. */
  long?: boolean;
};

/** A project's large name, with what it is and what it is built with beside it. */
export function CaseIntro({ project, long = false }: Props) {
  return (
    <div className={styles.intro}>
      <h3 className={styles.name({ long })}>{project.name}</h3>
      <div>
        <p className={styles.summary}>{project.summary}</p>
        <TechList className={styles.tech} items={project.tech} />
      </div>
    </div>
  );
}
