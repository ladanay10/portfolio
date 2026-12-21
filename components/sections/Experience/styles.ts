import { classes } from "@/lib/css";

export const styles = {
  experience: "px-gutter pt-40 max-phone:pt-26",
  list: "mt-10",
  job: classes(
    "grid grid-cols-[1fr_1.8fr_1.2fr] items-baseline gap-x-8 gap-y-1 border-t border-line pt-4.5 pb-5 last:border-b",
    "max-phone:grid-cols-[1fr]",
  ),
  role: "text-lead text-white",
} as const;
