import { classes } from "@/lib/css";

/* The rows keep the columns of Experience below, so the two lists line up. */
export const styles = {
  heading: "pt-35 text-title font-stretch-semi-condensed max-tablet:pt-26",
  list: "mt-10",
  row: classes(
    "grid grid-cols-[1fr_1.8fr_1.2fr] items-baseline gap-x-8 gap-y-4 border-t border-line pt-5 pb-6 last:border-b",
    "max-tablet:grid-cols-[1fr_2.2fr] max-phone:grid-cols-[1fr] max-phone:gap-y-2.5",
  ),
  period: "text-muted",
  name: "text-lead text-balance text-white",
  text: "max-w-[60ch] pt-2 text-pretty",
  side: "max-tablet:col-start-2 max-phone:col-start-1 max-phone:pt-1",
  links: "flex flex-wrap gap-x-6 gap-y-2 pt-4",
} as const;
