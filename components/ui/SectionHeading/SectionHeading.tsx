import type { ReactNode } from "react";

/** A section's large heading. */
export function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-section font-stretch-semi-condensed">{children}</h2>;
}
