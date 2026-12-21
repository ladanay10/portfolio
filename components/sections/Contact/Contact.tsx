import { CopyButton } from "@/components/ui/CopyButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { WeightText } from "@/components/ui/WeightText";
import { SECTION } from "@/constants/sections";
import { facts, links, person } from "@/content/person";
import { sections } from "@/content/sections";
import { styles } from "./styles";

export function Contact() {
  return (
    <section id={SECTION.contact} className={styles.contact}>
      <h2 className={styles.heading}>{sections.contact.title}</h2>
      <a className={styles.email} href={`mailto:${person.email}`}>
        <WeightText text={person.email} rest={500} peak={900} />
      </a>
      <div className={styles.links}>
        <CopyButton text={person.email} label="Copy email" />
        {Object.values(links).map((link) => (
          <ExternalLink key={link.href} href={link.href}>
            {link.label}
          </ExternalLink>
        ))}
      </div>
      <dl className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.term}>
            <dt className={styles.term}>{fact.term}</dt>
            <dd className={styles.detail}>{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
