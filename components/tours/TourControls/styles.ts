import { classes } from "@/lib/css";

/*
 * The chapters under a tour's route. The tour gives the row its height, padding and gap (className), and sets on
 * its scene the route colour (--accent) and the number of stops (--count); on a computer (fit) also the width of a
 * chapter (--chapter), where the play button stands (--play-left, and --play-lift above the row) and the unit (--u).
 * On a computer the chapters stand in columns under the route, each with its text.
 */
export const styles = {
  controls: "relative flex items-center fit:block",
  list: classes(
    "grid flex-1 auto-cols-[minmax(0,1fr)] grid-flow-col gap-3.5 max-tablet:gap-2.5 max-phone:gap-2",
    "fit:grid-flow-row fit:grid-cols-[repeat(var(--count),var(--chapter,minmax(0,1fr)))] fit:gap-0",
  ),
  chapter: "fit:relative fit:pr-5",
  button: classes(
    "peer flex h-12 w-full flex-col justify-center gap-2 text-left text-[15px] leading-[1.2] text-muted transition-colors duration-300",
    "hover:text-white aria-[current]:font-semibold aria-[current]:text-white",
    "max-tablet:text-[13px] max-tablet:font-stretch-semi-condensed",
    "fit:h-auto fit:flex-col-reverse fit:justify-end fit:gap-3.5 fit:text-[clamp(17px,calc(var(--u)*3.6),22px)] fit:font-semibold fit:font-stretch-semi-condensed fit:tracking-[-0.02em] fit:text-subtle",
    "fit:hover:text-white fit:aria-[current]:text-white fit:data-[passed=true]:text-white",
    /* On a computer the text belongs to the button too. */
    "fit:after:absolute fit:after:inset-0 fit:after:content-['']",
  ),
  /* The names are on phones' screens already, under the phones or under the window. */
  name: "truncate max-phone:sr-only fit:whitespace-normal",
  bar: classes(
    "relative h-1 overflow-hidden rounded-[4px] bg-track",
    "after:absolute after:inset-0 after:origin-left after:scale-x-0 after:rounded-[inherit] after:bg-white after:content-['']",
    "data-[state=done]:after:scale-x-100",
    "data-[state=now]:after:scale-x-[var(--done,0)] data-[state=now]:after:bg-(--accent)",
    "data-[state=chosen]:after:scale-x-100 data-[state=chosen]:after:bg-(--accent)",
  ),
  /* Where the text is told elsewhere on screen, the chapter keeps it for screen readers only. */
  text: classes(
    "sr-only",
    "fit:not-sr-only fit:pt-1.5 fit:text-[clamp(14px,calc(var(--u)*2.5),16px)] fit:leading-[1.4] fit:text-pretty fit:text-subtle fit:transition-colors fit:duration-500",
    "fit:peer-data-[passed=true]:text-muted",
  ),
  playSpot: "fit:absolute fit:bottom-[calc(100%+var(--play-lift))] fit:left-(--play-left)",
} as const;
