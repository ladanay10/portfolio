import { classes } from "@/lib/css";

export const styles = {
  /* The projects keep one rhythm, well apart. A link from the list lands just above a project's name. */
  projects: classes(
    "px-gutter pt-40 [&>article]:mt-35 [&>article]:scroll-mt-6",
    "max-tablet:pt-26 max-tablet:[&>article]:mt-24",
  ),
} as const;
