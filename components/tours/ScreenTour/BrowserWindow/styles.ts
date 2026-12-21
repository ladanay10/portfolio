import { classes } from "@/lib/css";

/*
 * --wide is the width of the window with a desktop page, and the screen keeps that page's height whatever is on it.
 * On a computer the window takes the screen's shape (--shape, width over height): a phone screen makes it a phone of
 * the same height, with no traffic lights and no sample badge. On a narrow page such a phone would be too small to
 * read, so the window keeps its shape and shows the part of the phone screen that matters, across its whole width
 * (--crop). The tour sets --chrome, the title bar's height, and on a computer --win, the window's width.
 */
export const styles = {
  window: classes(
    "group/window relative z-1 w-(--wide) overflow-hidden rounded-xl border border-[#333] bg-[#151515] will-change-transform [--wide:100cqw]",
    "[transition:width_0.6s_var(--ease-smooth),border-radius_0.6s_var(--ease-smooth)] motion-reduce:transition-none",
    "data-[device=phone]:rounded-3xl",
    "fit:w-[calc(var(--wide)_/_1.6_*_var(--shape,1.6))] fit:[--wide:var(--win)]",
  ),
  chrome: classes(
    "flex h-(--chrome) items-center gap-3.5 border-b border-line pr-2 pl-3.5 text-[13px] leading-none",
    "max-phone:gap-2.5 max-phone:pl-3",
  ),
  lights: classes(
    "mr-7 size-2 flex-none rounded-full bg-track shadow-[14px_0_var(--color-track),28px_0_var(--color-track)]",
    "group-data-[device=phone]/window:hidden max-phone:hidden",
  ),
  page: "min-w-0 flex-1 truncate text-muted group-data-[device=phone]/window:text-center",
  sample: "flex-none rounded-[5px] border border-[#333] px-1.75 py-1 text-[12px] text-muted group-data-[device=phone]/window:hidden",
  screen: "relative h-[calc(var(--wide)_/_1.6)] touch-pan-y overflow-hidden bg-[#f6f6f7]",
  /* The screens lie on top of each other and fade in turn; the one shown moves in slowly on its important part. */
  shot: classes(
    "absolute inset-0 origin-top-left opacity-0 [transition:opacity_0.6s,transform_0.7s_var(--ease-smooth)]",
    "data-[shown=true]:z-1 data-[shown=true]:opacity-100 data-[shown=true]:[transition:opacity_0.6s,transform_2.6s_cubic-bezier(0.45,0,0.2,1)]",
    "motion-reduce:[transition:opacity_0.3s] motion-reduce:data-[shown=true]:[transition:opacity_0.3s]",
  ),
  /* While the window changes shape, a screen is cut rather than squeezed. */
  image: "block size-full object-cover object-[0_calc(var(--crop,0)_*_100%)]",
} as const;
