import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobs } from "@/content/experience";
import { sections } from "@/content/sections";
import { styles } from "./styles";

export function Experience() {
  return (
    <section className={styles.experience}>
      <SectionHeading>{sections.experience.title}</SectionHeading>
      <ul className={styles.list}>
        {jobs.map((job) => (
          <li key={job.role} className={styles.job}>
            <span>{job.period}</span>
            <span className={styles.role}>{job.role}</span>
            <span>{job.place}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
