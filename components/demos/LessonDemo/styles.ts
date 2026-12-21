import { classes } from "@/lib/css";

/* Sized in the panel's container units (cqw), as the app is in its own window. --yellow is the app's colour. */
export const styles = {
  lesson: classes(
    "absolute inset-0 flex flex-col px-[7cqw] pt-[6cqw] text-[clamp(15px,2.4cqw,20px)] text-white [--yellow:#ffc93c]",
    "max-phone:relative max-phone:pt-6",
  ),
  progress: "h-[0.6em] flex-none overflow-hidden rounded-[1em] bg-[#2a2a2a]",
  progressBar: "block h-full origin-left rounded-[inherit] bg-(--yellow) transition-[scale] duration-500 ease-smooth",
  task: "mt-[2em] text-muted",
  phrase: "text-[2em] leading-[1.2] font-semibold font-stretch-semi-condensed tracking-[-0.025em]",
  line: classes(
    "mt-[1.4em] flex min-h-[7em] flex-wrap content-start gap-[0.5em] border-y-2 border-track py-[0.6em] transition-colors duration-300",
    "data-[state=correct]:border-(--yellow) motion-safe:data-[state=wrong]:animate-shake",
  ),
  bank: "mt-[1.4em] flex min-h-[7em] flex-wrap content-start gap-[0.5em]",
  result: classes(
    "-mx-[7cqw] mt-auto mb-0 flex items-center justify-between gap-[1em] px-[7cqw] py-[1em] text-muted [transition:background-color_0.3s,color_0.3s]",
    "data-[state=correct]:bg-(--yellow) data-[state=correct]:font-medium data-[state=correct]:text-black data-[state=wrong]:text-white",
  ),
  restart: "whitespace-nowrap text-inherit underline underline-offset-[0.25em]",
} as const;
