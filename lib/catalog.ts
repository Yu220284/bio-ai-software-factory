import {
  buildSpec,
  type AnalysisId,
  type LabConfig,
  type MakerId,
  type SensorId,
} from "@/lib/lab";
import type { Copy, Lang } from "@/lib/copy";

export const appIds = [
  "cellinone",
  "emr",
  "fret",
  "cellpose",
  "czi",
  "nd2",
  "lif",
] as const;

export type AppId = (typeof appIds)[number];

export const equipmentIds = ["evident", "zeiss", "nikon", "leica", "other"] as const;
export type EquipmentId = (typeof equipmentIds)[number];

const keywords: Record<AppId, string[]> = {
  cellinone: [
    "cell",
    "imaging",
    "microscope",
    "oir",
    "olympus",
    "evident",
    "fv4000",
    "細胞",
    "イメージ",
    "顕微鏡",
  ],
  emr: ["clinic", "emr", "chart", "record", "patient", "カルテ", "クリニック", "受診"],
  fret: ["fret", "atp", "ateam", "lactate", "laconic", "cfp", "yfp", "乳酸"],
  cellpose: ["segment", "cellpose", "nucleus", "nuclei", "mask", "セグメン", "核"],
  czi: ["zeiss", "czi", "lsm"],
  nd2: ["nikon", "nd2"],
  lif: ["leica", "lif", "stellaris"],
};

const equipmentBoost: Record<Exclude<EquipmentId, "other">, AppId[]> = {
  evident: ["cellinone"],
  zeiss: ["czi"],
  nikon: ["nd2"],
  leica: ["lif"],
};

export function suggestApps(needs: string, equipment: EquipmentId): AppId[] {
  const text = needs.toLowerCase();
  const scores = new Map<AppId, number>();
  for (const id of appIds) {
    let score = 0;
    for (const word of keywords[id]) {
      if (text.includes(word)) score += 2;
    }
    scores.set(id, score);
  }
  if (equipment !== "other") {
    for (const id of equipmentBoost[equipment]) {
      scores.set(id, (scores.get(id) ?? 0) + 3);
    }
  }
  const ranked = appIds
    .map((id) => ({ id, score: scores.get(id) ?? 0 }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
  const strong = ranked.filter((item) => item.score >= 2);
  return (strong.length > 0 ? strong : []).slice(0, 4).map((item) => item.id);
}

export function explainSuggestion(
  id: AppId,
  needs: string,
  equipment: EquipmentId,
  lang: Lang,
): string {
  const text = needs.toLowerCase();
  const hit = keywords[id].find((word) => text.includes(word));
  const boosted = equipment !== "other" && equipmentBoost[equipment].includes(id);
  if (lang === "ja") {
    if (hit) return `依頼の「${hit}」に一致。`;
    if (boosted) return `選択した機器（${equipment}）に一致。`;
    return "カタログの規則による。";
  }
  if (hit) return `Matched "${hit}" in the request.`;
  if (boosted) return `Matches the ${equipment} microscope.`;
  return "Included by the catalog rules.";
}

export function specForRequest(
  needs: string,
  equipment: EquipmentId,
  demo: Copy["demo"],
): string {
  const text = needs.toLowerCase();
  const maker: MakerId =
    equipment === "zeiss"
      ? "zeiss"
      : equipment === "nikon"
        ? "nikon"
        : equipment === "leica"
          ? "leica"
          : "evident";
  const sensors: SensorId[] = ["confocal"];
  const analyses: AnalysisId[] = ["export"];
  const wantsFret = keywords.fret.some((word) => text.includes(word));
  const wantsCells =
    keywords.cellpose.some((word) => text.includes(word)) ||
    keywords.cellinone.some((word) => text.includes(word));
  if (wantsFret) {
    sensors.push("fret");
    analyses.unshift("ateam", "laconic");
  }
  if (wantsCells) analyses.unshift("cells", "nuclei");
  const config: LabConfig = {
    maker,
    sensors,
    analyses,
    sharing: true,
  };
  const spec = buildSpec(config, demo);
  if (equipment !== "other") return spec;
  return spec
    .replace(/^ {2}maker: .*/m, "  maker: other")
    .replace(/^ {2}class: .*/m, "  class: unspecified")
    .replace(/^ {2}format: .*/m, "  format: unspecified")
    .replace(/^ {2}reader: .*/m, "  reader: unspecified");
}
