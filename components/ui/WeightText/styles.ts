export const styles = {
  text: "group/weight relative block",
  word: "inline-block whitespace-nowrap",
  /* On load the letters can grow from hairline to their weight, one after another. */
  letter: "inline-block transition-[font-weight] duration-300 ease-out motion-safe:group-data-[entrance=true]/weight:animate-grow",
} as const;
