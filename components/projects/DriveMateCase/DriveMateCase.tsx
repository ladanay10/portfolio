import { CaseIntro } from "@/components/projects/CaseIntro";
import { TripAutopilot } from "@/components/tours/TripAutopilot";
import type { AppProject } from "@/types/project";
import { styles } from "./styles";

/** The app: its name, the route of its screens across the page, then what was built. */
export function DriveMateCase({ project }: { project: AppProject }) {
  return (
    <article>
      <CaseIntro project={project} />
      <TripAutopilot stops={project.stops} label={project.label} accent={project.accent} />
      <ul className={styles.features}>
        {project.features.map((feature) => (
          <li key={feature.name}>
            <h4 className={styles.name}>{feature.name}</h4>
            <p className={styles.text}>{feature.text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
