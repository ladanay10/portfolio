/** What the button does from each state: while the window is in close, it shows the whole page, and back. */
export const ACTIONS = {
  close: {
    label: "Show the whole page",
    text: "Whole page",
    icon: "M3 7.5V3h4.5M17 7.5V3h-4.5M3 12.5V17h4.5M17 12.5V17h-4.5",
  },
  whole: {
    label: "Zoom in",
    text: "Zoom in",
    icon: "M8.5 3a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM12.5 12.5 17 17M6 8.5h5M8.5 6v5",
  },
} as const;
