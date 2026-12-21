import { classes } from "@/lib/css";

/*
 * The route, the dot and the chapters look exactly like the DriveMate tour: one unit, --u, the same streets, the
 * same strokes and the same chapter bars. --chrome is the window's title bar and --strip the band under it that
 * the route runs in. Crowded screens make the window narrower (--fit) so the route, the chapters and the text fit
 * under it; a phone held sideways puts the chapters and the text beside it. On a computer (fit) the window is as
 * big as fits above the chapters (--win; the tour measures --below) and the play button stands at the end of the
 * route.
 */
export const styles = {
  scene: classes(
    "[--chrome:36px] [--u:3.2px] [--strip:calc(var(--u)_*_13)] mt-6 mb-14 scroll-mt-header",
    "crowded:[--fit:max((100svh_-_340px)_*_1.6,min((100svh_-_var(--spacing-header)_-_var(--chrome)_-_var(--strip)_-_16px)_*_1.6,440px))]",
    "sideways:grid sideways:grid-cols-[var(--fit)_minmax(0,1fr)] sideways:grid-rows-[auto_1fr] sideways:gap-x-7 sideways:gap-y-0",
    "fit:[--u:calc((100vw_-_2_*_var(--spacing-gutter))_/_275)] fit:[--below:150px]",
    "fit:[--win:min(var(--u)_*_180,(100svh_-_var(--spacing-header)_-_40px_-_var(--strip)_-_var(--below)_-_var(--chrome))_*_1.6)]",
    "fit:[--play-left:calc(100%_-_44px)] fit:[--play-lift:calc((var(--strip)_-_44px)_/_2)]",
  ),
  /* The window's width is measured against the view: 100cqw. */
  view: classes(
    "@container relative touch-pan-y pb-(--strip)",
    "crowded:mx-auto crowded:w-[min(100%,var(--fit))] sideways:row-[1/3] fit:touch-auto",
  ),
  controls: "gap-4 crowded:mx-auto crowded:w-[min(100%,var(--fit))] sideways:m-0 sideways:w-auto",
  /* Under the window the text is told once, for the stop on screen. */
  now: "min-h-[7.5em] pt-4 crowded:mx-auto crowded:w-[min(100%,var(--fit))] sideways:m-0 sideways:w-auto",
  nowTitle: "text-[20px] leading-[1.2] font-stretch-semi-condensed tracking-[-0.02em]",
  nowText: "pt-1.5 text-[15px] leading-[1.45] text-pretty",
} as const;
