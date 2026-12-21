/* The demo sets --orange, HubSpot's colour; the wire sets --travel, how long the change takes along it. */
export const styles = {
  wire: "group/wire relative min-h-[4.5em] justify-self-center border-l-2 border-track",
  pulse: "absolute top-0 -left-0.5 h-[34%] w-0.5 bg-(--orange) opacity-0 motion-safe:group-data-[syncing=true]/wire:animate-travel",
  status: "absolute top-1/2 left-[1em] -translate-y-1/2 whitespace-nowrap text-white",
} as const;
