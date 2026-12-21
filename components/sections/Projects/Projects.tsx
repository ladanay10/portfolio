import { DriveMateCase } from "@/components/projects/DriveMateCase";
import { MoreWork } from "@/components/projects/MoreWork";
import { TourCase } from "@/components/projects/TourCase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SECTION } from "@/constants/sections";
import { driveMate, hiring, moreWork, visibility, website } from "@/content/projects";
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
      <TourCase project={website} />
      <MoreWork title={sections.projects.more} projects={moreWork} />
    </section>
  );
}
