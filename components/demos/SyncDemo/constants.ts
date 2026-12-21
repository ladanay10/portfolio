/** The deal's stages on the CRM side, and the deal itself. */
export const STAGES = ["New", "Contract sent", "Closed won"] as const;
export const DEAL = { id: "1042", name: "Northside School" } as const;

/** The other rows of the old product's table, around the deal. */
export const ACCOUNTS = {
  above: { id: "1041", name: "Riverside Clinic", status: "Closed won" },
  below: { id: "1043", name: "Oak Street Bakery", status: "New" },
} as const;

/** Milliseconds the change takes to travel along the wire. */
export const TRAVEL_MS = 700;
/** Until the visitor touches it, the deal moves on a stage this often, in milliseconds. */
export const AUTOPLAY_MS = 2600;
