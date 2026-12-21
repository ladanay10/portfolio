import { classes } from "@/lib/css";

/*
 * The scene sets the unit, --u, that the route and the phones (TripStop) are measured in. On a computer (fit) the
 * whole route fits the width of the page with the text under each phone; on a low screen it gets smaller, so that
 * the project's heading, the phones and the text are seen together. The play button stands in the free space beside
 * the last phone.
 */
export const styles = {
  scene: classes(
    "[--controls:72px] [--height:clamp(380px,100svh_-_var(--spacing-header),1032px)] [--u:min((var(--height)_-_var(--controls))_/_100,9.6px)]",
    "-mx-gutter mt-6 mb-14 scroll-mt-header max-phone:[--controls:60px]",
    "fit:[--captions:128px] fit:[--heading:160px] fit:[--free:calc(100svh_-_var(--spacing-header)_-_var(--captions))]",
    "fit:[--u:min((100vw_-_2_*_var(--spacing-gutter))_/_275,max((var(--free)_-_var(--heading))_/_95,min(5px,var(--free)_/_95)))]",
    "fit:[--chapter:calc(var(--u)_*_55)] fit:[--play-left:calc(var(--spacing-gutter)_+_var(--u)_*_275_-_44px)] fit:[--play-lift:calc(var(--u)_*_9)]",
  ),
  view: classes(
    "flex h-[calc(var(--height)_-_var(--controls))] touch-pan-y items-center overflow-clip",
    "fit:h-[calc(var(--u)_*_95)] fit:touch-auto fit:items-start fit:pl-gutter",
  ),
  rail: "relative h-[calc(var(--u)_*_100)] w-[calc(var(--u)_*_var(--width))] flex-none origin-left will-change-transform",
  /* The chapters under the scene. */
  controls: classes(
    "h-(--controls) gap-5.5 border-t border-line bg-black px-gutter max-phone:gap-4",
    "fit:h-auto fit:min-h-(--captions) fit:border-0",
  ),
} as const;
