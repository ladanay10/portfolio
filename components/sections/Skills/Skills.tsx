"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tech } from "@/components/ui/Tech";
import { SECTION } from "@/constants/sections";
import { sections } from "@/content/sections";
import { skills } from "@/content/skills";
import { cssVars } from "@/lib/css";
import { REVEAL } from "./constants";
import { styles } from "./styles";

export function Skills() {
  const listRef = useRef<HTMLDListElement>(null);
  const seen = useInView(listRef, REVEAL);

  return (
    <section id={SECTION.skills} className={styles.skills}>
      <SectionHeading>{sections.skills.title}</SectionHeading>
      <dl ref={listRef} className={styles.table} data-seen={seen}>
        {skills.map((group, g) => (
          <div key={group.group} className={styles.row} style={cssVars({ "--g": g })}>
            <dt className={styles.group}>{group.group}</dt>
            <dd>
              <ul className={styles.items}>
                {group.items.map((item, i) => (
                  <Tech key={item} name={item} index={i} />
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
