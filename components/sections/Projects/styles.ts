import { classes } from "@/lib/css";

export const styles = {
  /* The projects keep one rhythm: the first close under the introduction, the rest well apart. */
  projects: classes(
    "px-gutter pt-40 [&>article]:pt-18 [&>article+article]:pt-35",
    "max-tablet:pt-26 max-tablet:[&>article+article]:pt-24",
  ),
  top: "flex items-end justify-between gap-x-12 gap-y-4 max-tablet:flex-col max-tablet:items-start",
  intro: "max-w-[40ch]",
} as const;
