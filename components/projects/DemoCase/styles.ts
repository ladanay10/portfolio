import { classes } from "@/lib/css";

/* One column on tablets and phones: name, summary, then the preview, then the details. */
export const styles = {
  case: classes(
    "grid grid-cols-[minmax(0,5fr)_minmax(0,8fr)] items-center gap-x-16 gap-y-10",
    "max-tablet:flex max-tablet:flex-col max-tablet:items-stretch max-tablet:gap-0",
  ),
  text: "max-tablet:contents",
  name: "text-title font-stretch-semi-condensed max-tablet:-order-2",
  summary: "pt-4 text-summary text-white max-tablet:-order-2",
  tech: "pt-6",
  /* overflow: clip, unlike hidden, lets a tall preview grow the panel on small phones. */
  panel: classes(
    "@container relative grid aspect-[8/7] overflow-clip rounded-2xl bg-panel",
    "supports-[animation-timeline:view()]:motion-safe:scroll-open",
    "max-tablet:-order-1 max-tablet:mt-7 max-phone:aspect-[4/5]",
  ),
} as const;
