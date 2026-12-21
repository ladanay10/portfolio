import type { ReactNode } from "react";
import { WorkDone } from "@/components/projects/WorkDone";
import { TechList } from "@/components/ui/TechList";
import type { DemoProject } from "@/types/project";
import { styles } from "./styles";

type Props = {
  project: DemoProject;
  /** A working preview, rebuilt for the page with sample data. */
  demo: ReactNode;
};

/** A project told beside a preview you can use: text on the left, the preview on the right. */
export function DemoCase({ project, demo }: Props) {
  return (
    <article className={styles.case}>
      <div className={styles.text}>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.summary}>{project.summary}</p>
        <WorkDone items={project.did} layout="rows" />
        <TechList className={styles.tech} items={project.tech} />
      </div>
      <div className={styles.panel} data-slot="panel">
        {demo}
      </div>
    </article>
  );
}
