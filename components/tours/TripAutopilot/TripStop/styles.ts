import { classes } from "@/lib/css";

/*
 * Measured in the tour's unit, --u, from the DriveMate scene. The stop's data attributes drive the rest: passed
 * (the dot has reached it, the phone wakes up), far (the camera is pulled back: every phone is lit and only the
 * names are left to read) and tall (phones and portrait tablets, with the text under each phone). Tailwind only
 * sees whole class names, so the group variants are written out in full.
 */
export const styles = {
  stop: "group/stop absolute top-[calc(var(--u)_*_var(--y))] left-[calc(var(--u)_*_var(--x))]",
  phone: classes(
    "relative aspect-[320/696] w-[calc(var(--u)_*_30.5)] -translate-x-1/2 overflow-hidden rounded-[calc(var(--u)_*_4)] bg-[#171a1d]",
    "shadow-[0_0_0_calc(var(--u)_*_0.75)_#000,0_0_0_calc(var(--u)_*_0.75_+_1px)_#4d4d4d]",
    "scale-95 brightness-60 [transition:filter_0.7s,scale_0.9s_var(--ease-smooth)] motion-reduce:transition-none",
    "group-data-[passed=true]/stop:scale-100 group-data-[passed=true]/stop:filter-none",
    "group-data-[far=true]/stop:scale-100 group-data-[far=true]/stop:filter-none group-data-[far=true]/stop:duration-250",
    "group-data-[tall=true]/stop:w-[calc(var(--u)_*_25.75)]",
    /* On a computer the whole route is on screen, and a phone can be clicked. */
    "fit:w-[calc(var(--u)_*_36)] fit:cursor-pointer",
  ),
  screen: "absolute inset-0 size-full",
  /* The second screen opens from the tapped button. */
  opened: classes(
    "[clip-path:circle(0_at_var(--tap-x)_var(--tap-y))] [transition:clip-path_0.5s_var(--ease-smooth)]",
    "group-data-[passed=true]/stop:[clip-path:circle(125%_at_var(--tap-x)_var(--tap-y))]",
    "group-data-[passed=true]/stop:[transition:clip-path_1s_1.15s_cubic-bezier(0.5,0,0.2,1)]",
    "motion-reduce:transition-none motion-reduce:group-data-[passed=true]/stop:transition-none",
  ),
  tap: classes(
    "absolute top-(--tap-y) left-(--tap-x) aspect-square w-[calc(var(--u)_*_5)] -translate-1/2 rounded-full bg-white opacity-0",
    "motion-safe:group-data-[passed=true]/stop:animate-tap",
  ),
  text: classes(
    "absolute top-[calc(var(--u)_*_21)] left-[calc(var(--u)_*_19.5)] w-[calc(var(--u)_*_36)] text-subtle transition-colors duration-500",
    "group-data-[passed=true]/stop:text-muted",
    "group-data-[tall=true]/stop:[--width:max(var(--u)_*_42,236px)] group-data-[tall=true]/stop:top-[calc(var(--u)_*_64)]",
    "group-data-[tall=true]/stop:left-[calc(var(--width)_/_-2)] group-data-[tall=true]/stop:w-(--width)",
    /* Phones held sideways: little height, so the text starts higher and gets smaller. */
    "short:group-data-[tall=false]/stop:top-[calc(var(--u)_*_7)] short:group-data-[tall=false]/stop:w-[calc(var(--u)_*_39)]",
  ),
  name: classes(
    "origin-bottom-left text-[length:max(20px,var(--u)_*_4.2)] leading-[1.08] font-stretch-semi-condensed tracking-[-0.03em] text-inherit",
    "[transition:color_0.5s,scale_0.5s_var(--ease-smooth)]",
    "group-data-[passed=true]/stop:text-white group-data-[far=true]/stop:text-white group-data-[far=true]/stop:duration-250",
    "group-data-[far=true]/stop:group-data-[tall=false]/stop:scale-120 group-data-[far=true]/stop:group-data-[tall=true]/stop:scale-135",
    "group-data-[tall=true]/stop:text-[length:max(20px,var(--u)_*_3.4)]",
    "short:group-data-[tall=false]/stop:text-[17px]",
  ),
  description: classes(
    "pt-[0.6em] text-[length:max(15px,var(--u)_*_2.1)] leading-[1.45] text-pretty transition-opacity duration-250",
    "group-data-[far=true]/stop:opacity-0",
    "group-data-[tall=true]/stop:pt-[0.35em] group-data-[tall=true]/stop:text-[length:max(14px,var(--u)_*_2)] group-data-[tall=true]/stop:leading-[1.4]",
    "short:group-data-[tall=false]/stop:text-[13px] short:group-data-[tall=false]/stop:leading-[1.35]",
  ),
} as const;
