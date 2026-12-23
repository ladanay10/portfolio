import { CaseIntro } from "@/components/projects/CaseIntro";
import { WorkDone } from "@/components/projects/WorkDone";
import { TripAutopilot } from "@/components/tours/TripAutopilot";
import type { AppProject } from "@/types/project";

/** The app: its name, the route of its screens across the page, then what I did on it, in one row. */
export function DriveMateCase({ project }: { project: AppProject }) {
  return (
    <article id={project.id}>
      <CaseIntro project={project} />
      <TripAutopilot stops={project.stops} label={project.label} accent={project.accent} />
      <WorkDone items={project.did} />
    </article>
  );
}
