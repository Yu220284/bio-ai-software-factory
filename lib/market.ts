export type ShareId = "evident" | "zeiss" | "nikon" | "leica" | "remainder";

export type RegionShare = {
  id: ShareId;
  pct: number;
};

export const marketData = {
  asOf: "December 2026",
  instruments: 294,
  singapore: {
    instruments: 96,
    facilities: 10,
    shares: [
      { id: "evident", pct: 34 },
      { id: "zeiss", pct: 26 },
      { id: "nikon", pct: 16 },
      { id: "leica", pct: 16 },
      { id: "remainder", pct: 8 },
    ] satisfies RegionShare[],
  },
  california: {
    instruments: 198,
    facilities: 16,
    shares: [
      { id: "zeiss", pct: 46 },
      { id: "nikon", pct: 26 },
      { id: "leica", pct: 21 },
      { id: "evident", pct: 4 },
      { id: "remainder", pct: 3 },
    ] satisfies RegionShare[],
  },
} as const;
