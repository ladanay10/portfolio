import { classes } from "@/lib/css";

/** A white text link whose underline retracts and redraws on hover. */
const link = classes(
  "bg-[linear-gradient(currentColor,currentColor)] bg-size-[100%_1px] bg-position-[0_100%] bg-no-repeat pb-0.5 text-white",
  "motion-safe:hover:animate-redraw",
);

export const styles = { link } as const;
