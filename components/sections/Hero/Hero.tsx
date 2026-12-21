import { buttonVariants } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { WeightText } from "@/components/ui/WeightText";
import { SECTION } from "@/constants/sections";
import { links, person } from "@/content/person";
import { styles } from "./styles";

export function Hero() {
  return (
    <section id={SECTION.top} className={styles.hero}>
      <h1 className={styles.title}>
        <WeightText text={person.name} rest={600} peak={900} entrance />{" "}
        <WeightText text={person.role} rest={300} peak={800} offset={person.name.length} entrance />
      </h1>
      <div className={styles.below}>
        <div className={styles.pitch}>
          <p>{person.pitch}</p>
          <p className={styles.availability}>{person.availability}</p>
        </div>
        <div className={styles.actions}>
          <a className={buttonVariants()} href={`mailto:${person.email}`}>
            Email me
          </a>
          <ExternalLink href={links.resume.href}>{links.resume.label}</ExternalLink>
        </div>
      </div>
    </section>
  );
}
