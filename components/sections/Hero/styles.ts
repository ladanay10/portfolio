import { classes } from "@/lib/css";

export const styles = {
  hero: classes(
    "flex min-h-[min(76svh,820px)] scroll-mt-header flex-col justify-between gap-14 px-gutter pt-[7svh]",
    "max-tablet:min-h-0 max-tablet:gap-12 max-phone:gap-7 max-phone:pt-[4svh]",
  ),
  title: "text-hero font-stretch-semi-condensed text-wrap max-phone:text-[min(16vw,84px)]",
  below: classes(
    "flex items-end justify-between gap-x-16 gap-y-8 motion-safe:animate-appear",
    "max-phone:flex-col max-phone:items-start max-phone:gap-6",
  ),
  pitch: "max-w-[46ch] text-[clamp(19px,1.75vw,28px)] leading-[1.4] text-white max-phone:text-[18px]",
  availability: "pt-2.5 text-muted",
  actions: "flex shrink-0 items-center gap-7",
} as const;
