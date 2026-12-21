import { classes } from "@/lib/css";

const round = "[stroke-linecap:round] [stroke-linejoin:round]";

/* Streets and route, in the tour's unit. The colour is the project's own: the tour sets --accent. */
export const styles = {
  map: "pointer-events-none absolute inset-0 size-full overflow-visible fill-none",
  ahead: classes("stroke-[#2a2d38] stroke-[0.7]", round),
  line: classes("stroke-(--accent) stroke-[0.8] [stroke-dasharray:1] [stroke-dashoffset:1]", round),
  /* Ties a window to the route. */
  stem: "stroke-(--accent) stroke-[0.5]",
  marker: "fill-black stroke-[#565a68] stroke-[0.6] transition-[stroke] duration-400 data-[passed=true]:stroke-white",
  halo: "fill-(--accent) opacity-40 motion-safe:animate-halo",
  dot: "fill-white stroke-(--accent) stroke-[0.7]",
} as const;
