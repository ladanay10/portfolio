/** How wide each cover is drawn, for next/image: the window fills its card, the phone about a third of it. */
export const COVER_SIZES = {
  window: "(max-width: 960px) 50vw, 25vw",
  phone: "(max-width: 960px) 18vw, 9vw",
} as const;
