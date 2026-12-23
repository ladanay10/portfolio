import { ExternalLink } from "@/components/ui/ExternalLink";
import { TechList } from "@/components/ui/TechList";
import type { SmallProject } from "@/types/project";
import { styles } from "./styles";

type Props = {
  title: string;
  projects: readonly SmallProject[];
};

/** Smaller projects in rows, like the experience below: when, what I built, and what with, with its code if public. */
export function MoreWork({ title, projects }: Props) {
  return (
    <div>
      <h3 className={styles.heading}>{title}</h3>
      <ul className={styles.list}>
        {projects.map((project) => (
          <li key={project.name} className={styles.row}>
            <span className={styles.period}>{project.period}</span>
            <div>
              <h4 className={styles.name}>{project.name}</h4>
              <p className={styles.text}>{project.text}</p>
            </div>
            <div className={styles.side}>
              <TechList items={project.tech} />
              {project.links && (
                <p className={styles.links}>
                  {project.links.map((link) => (
                    <ExternalLink key={link.href} href={link.href}>
                      {link.label}
                    </ExternalLink>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
