import { CaseIntro } from "@/components/projects/CaseIntro";
import { WorkDone } from "@/components/projects/WorkDone";
import { ScreenTour } from "@/components/tours/ScreenTour";
import type { PlatformProject } from "@/types/project";

/** A web platform told on the route with its own pages, then what I did on it, in one row. */
export function TourCase({ project }: { project: PlatformProject }) {
  return (
    <article id={project.id}>
      <CaseIntro project={project} long />
      <ScreenTour stops={project.stops} label={project.label} accent={project.accent} badge={project.badge} />
      <WorkDone items={project.did} />
    </article>
  );
}
