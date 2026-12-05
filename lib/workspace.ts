import type { AppId, EquipmentId } from "@/lib/catalog";

export type WorkspaceKind = "cellinone" | "fret" | "cellpose" | "reader" | "emr" | "custom";

export type SampleCell = {
  x: number;
  y: number;
  rx: number;
  ry: number;
  dapi: number;
  gfp: number;
  rfp: number;
};

const gear: Record<EquipmentId, { format: string; maker: string }> = {
  evident: { format: ".oir", maker: "Evident / Olympus" },
  zeiss: { format: ".czi", maker: "Zeiss" },
  nikon: { format: ".nd2", maker: "Nikon" },
  leica: { format: ".lif", maker: "Leica" },
  other: { format: "—", maker: "Other" },
};

export function kindForApp(id: AppId): WorkspaceKind {
  if (id === "cellinone") return "cellinone";
  if (id === "fret") return "fret";
  if (id === "cellpose") return "cellpose";
  if (id === "emr") return "emr";
  return "reader";
}

export function gearFor(equipment: EquipmentId): { format: string; maker: string } {
  return gear[equipment];
}

export function sampleField(seedText: string): SampleCell[] {
  const rand = mulberry32(hash(seedText || "cellinone"));
  const count = 8 + Math.floor(rand() * 5);
  return Array.from({ length: count }, () => ({
    x: 0.14 + rand() * 0.72,
    y: 0.14 + rand() * 0.72,
    rx: 0.028 + rand() * 0.04,
    ry: 0.022 + rand() * 0.034,
    dapi: 0.25 + rand() * 0.75,
    gfp: rand(),
    rfp: rand(),
  }));
}

export function visibleCells(
  cells: SampleCell[],
  channels: { dapi: boolean; gfp: boolean; rfp: boolean },
): SampleCell[] {
  return cells.filter((cell) => {
    if (channels.dapi && cell.dapi > 0.45) return true;
    if (channels.gfp && cell.gfp > 0.45) return true;
    if (channels.rfp && cell.rfp > 0.45) return true;
    return false;
  });
}

export function fretRatio(cells: SampleCell[]): number | null {
  const ratios = cells
    .filter((cell) => cell.gfp + cell.rfp > 0.2)
    .map((cell) => cell.gfp / (cell.gfp + cell.rfp));
  if (ratios.length === 0) return null;
  const mean = ratios.reduce((sum, value) => sum + value, 0) / ratios.length;
  return Math.round(mean * 100) / 100;
}

export function measurementsCsv(cells: SampleCell[]): string {
  const lines = ["cell,x,y,dapi,gfp,rfp"];
  cells.forEach((cell, index) => {
    lines.push(
      [
        index + 1,
        cell.x.toFixed(3),
        cell.y.toFixed(3),
        cell.dapi.toFixed(2),
        cell.gfp.toFixed(2),
        cell.rfp.toFixed(2),
      ].join(","),
    );
  });
  return lines.join("\n");
}

function hash(text: string): number {
  let seed = 2166136261;
  for (const char of text) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
  return seed >>> 0;
}

function mulberry32(seed: number) {
  let state = seed;
  return function rand() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
