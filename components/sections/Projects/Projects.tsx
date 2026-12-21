import { LessonDemo } from "@/components/demos/LessonDemo";
import { SyncDemo } from "@/components/demos/SyncDemo";
import { DemoCase } from "@/components/projects/DemoCase";
import { DriveMateCase } from "@/components/projects/DriveMateCase";
import { MoreWork } from "@/components/projects/MoreWork";
import { TourCase } from "@/components/projects/TourCase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION } from "@/constants/sections";
import { driveMate, hiring, lesson, moreWork, sync, visibility } from "@/content/projects";
import { sections } from "@/content/sections";
import { styles } from "./styles";

export function Projects() {
  return (
    <section id={SECTION.projects} className={styles.projects}>
      <div className={styles.top}>
        <SectionHeading>{sections.projects.title}</SectionHeading>
        <p className={styles.intro}>{sections.projects.intro}</p>
      </div>
      <DriveMateCase project={driveMate} />
      <TourCase project={visibility} />
      <TourCase project={hiring} />
      <DemoCase project={lesson} demo={<LessonDemo />} />
      <DemoCase project={sync} demo={<SyncDemo />} />
      <MoreWork title={sections.projects.more} projects={moreWork} />
    </section>
  );
}
