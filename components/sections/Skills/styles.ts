import { classes } from "@/lib/css";

export const styles = {
  skills: "px-gutter pt-22 max-phone:pt-18",
  /* Once, when the table comes into view: every logo lights up in its own colour, then settles to white. */
  table: "mt-10 motion-safe:data-[seen=true]:[&_svg]:animate-light",
  row: classes(
    "grid grid-cols-[1fr_3fr] items-baseline gap-x-8 gap-y-2 border-t border-line pt-4.5 pb-5 last:border-b",
    "max-phone:grid-cols-[1fr]",
  ),
  group: "text-muted",
  items: "flex flex-wrap gap-x-8 gap-y-2 text-lead max-phone:gap-x-5.5 max-phone:gap-y-1.5",
} as const;
