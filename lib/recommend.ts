import {
  appIds,
  equipmentIds,
  explainSuggestion,
  specForRequest,
  suggestApps,
  type AppId,
  type EquipmentId,
} from "@/lib/catalog";
import { copy, type Lang } from "@/lib/copy";

export type RecommendSource = "openai" | "rules";

export type RecommendItem = {
  id: AppId;
  reason: string;
};

export type RecommendResponse = {
  source: RecommendSource;
  rateLimited: boolean;
  items: RecommendItem[];
  spec: string;
};

export type RecommendRequest = {
  needs: string;
  equipment: EquipmentId;
  lang: Lang;
};

const TOP_LEVEL_KEYS = [
  "kind",
  "residency",
  "raw_data_egress",
  "microscope",
  "sensors",
  "analysis",
  "sharing_server",
  "flags",
  "pipeline",
] as const;

const MICROSCOPE_KEYS = ["maker", "class", "format", "reader"] as const;

const MAX_NEEDS = 4000;
const MAX_ITEMS = 4;
const MAX_REASON = 200;
const MAX_SPEC = 8000;

export function rulesRecommendation(
  needs: string,
  equipment: EquipmentId,
  lang: Lang,
  rateLimited = false,
): RecommendResponse {
  const ids = suggestApps(needs, equipment);
  return {
    source: "rules",
    rateLimited,
    items: ids.map((id) => ({
      id,
      reason: explainSuggestion(id, needs, equipment, lang),
    })),
    spec: specForRequest(needs, equipment, copy[lang].demo),
  };
}

export function parseRecommendRequest(value: unknown): RecommendRequest | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (typeof record.needs !== "string") return null;
  const needs = record.needs.slice(0, MAX_NEEDS);
  if (typeof record.equipment !== "string" || !isEquipmentId(record.equipment)) return null;
  if (record.lang !== undefined && record.lang !== "en" && record.lang !== "ja") return null;
  const lang: Lang = record.lang === "ja" ? "ja" : "en";
  return { needs, equipment: record.equipment, lang };
}

export function readRecommendResponse(value: unknown): RecommendResponse | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (record.source !== "openai" && record.source !== "rules") return null;
  if (typeof record.rateLimited !== "boolean") return null;
  if (typeof record.spec !== "string" || !record.spec.trim()) return null;
  if (!Array.isArray(record.items)) return null;
  const items: RecommendItem[] = [];
  for (const entry of record.items) {
    const item = readItem(entry);
    if (!item) return null;
    items.push(item);
  }
  return {
    source: record.source,
    rateLimited: record.rateLimited,
    items,
    spec: record.spec,
  };
}

/**
 * Accept a model object only when every id is a real catalog id and the YAML
 * has the same keys as the rule-based spec. Anything else is a failed check.
 */
export function acceptModelOutput(value: unknown): { items: RecommendItem[]; spec: string } | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (!Array.isArray(record.items) || record.items.length > MAX_ITEMS) return null;
  const items: RecommendItem[] = [];
  const seen = new Set<string>();
  for (const entry of record.items) {
    const item = readItem(entry);
    if (!item || seen.has(item.id)) return null;
    seen.add(item.id);
    items.push(item);
  }
  if (typeof record.spec !== "string") return null;
  const spec = unwrapYaml(record.spec);
  if (!spec || spec.length > MAX_SPEC || !specHasRuleKeys(spec)) return null;
  return { items, spec };
}

export function recommendationPrompt(input: RecommendRequest): { system: string; user: string } {
  const example = specForRequest(input.needs, input.equipment, copy[input.lang].demo);
  const apps = appIds
    .map((id) => `- ${id}: ${copy.en.store.apps[id].name}. ${copy.en.store.apps[id].blurb}`)
    .join("\n");
  const language = input.lang === "ja" ? "Japanese" : "English";
  const system = [
    "You recommend MedCode catalog apps and write one site spec.",
    "Choose at most 4 apps that fit the request. Use only these ids:",
    apps,
    `Each reason is one sentence in ${language}, with no line break and no emoji.`,
    "The spec is YAML with the same keys as the example, in the same order.",
    "Required top-level keys: kind, residency, raw_data_egress, microscope, sensors, analysis, sharing_server, flags, pipeline.",
    "microscope contains only maker, class, format, and reader.",
    "Keep kind, residency, raw_data_egress, pipeline, and the microscope block the same as the example.",
    "Change sensors, analysis, and flags so they fit the needs.",
    "Sensor tokens: confocal-fluorescence, spinning-disk, fret-cfp-yfp, brightfield, dic.",
    "Analysis forms: cellpose-cells, cellpose-nuclei, a fret-ratio (sensor ATeam and analyte ATP, or sensor Laconic and analyte lactate, channels [CFP, YFP]), and export: [csv, ome-tiff].",
    "If analysis includes a fret-ratio and sensors omit fret-cfp-yfp, flags is a list containing missing-fret-channels. Otherwise flags: [].",
    "sharing_server is lab-network or off.",
    "Do not add keys, rename keys, or wrap the YAML in fences.",
  ].join("\n");
  const user = [
    `Equipment id: ${input.equipment}`,
    "Needs:",
    input.needs.trim() || "(none stated)",
    "Example spec. Copy its keys and microscope block. Tailor sensors, analysis, and flags:",
    example,
  ].join("\n");
  return { system, user };
}

function readItem(value: unknown): RecommendItem | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (typeof record.id !== "string" || !isAppId(record.id)) return null;
  const reason = oneLine(record.reason);
  if (!reason) return null;
  return { id: record.id, reason };
}

function oneLine(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const line = value.replace(/\s+/g, " ").trim();
  if (!line || line.length > MAX_REASON) return null;
  return line;
}

function unwrapYaml(value: string): string {
  const trimmed = value.trim();
  const fenced = /^```(?:yaml)?\s*([\s\S]*?)\s*```$/.exec(trimmed);
  return (fenced?.[1] ?? trimmed).trim();
}

export function specHasRuleKeys(yaml: string): boolean {
  const top = new Set<string>();
  const microscope = new Set<string>();
  let inMicroscope = false;
  for (const raw of yaml.split(/\r?\n/)) {
    const line = raw.replace(/\t/g, "  ");
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const indent = line.length - line.trimStart().length;
    const key = /^([A-Za-z_][A-Za-z0-9_]*)\s*:/.exec(line.trimStart());
    if (!key) continue;
    if (indent === 0) {
      if (!TOP_LEVEL_KEYS.includes(key[1] as (typeof TOP_LEVEL_KEYS)[number])) return false;
      top.add(key[1]);
      inMicroscope = key[1] === "microscope";
      continue;
    }
    if (!inMicroscope) continue;
    if (!MICROSCOPE_KEYS.includes(key[1] as (typeof MICROSCOPE_KEYS)[number])) return false;
    microscope.add(key[1]);
  }
  return (
    TOP_LEVEL_KEYS.every((key) => top.has(key)) &&
    MICROSCOPE_KEYS.every((key) => microscope.has(key))
  );
}

function isAppId(value: string): value is AppId {
  return (appIds as readonly string[]).includes(value);
}

function isEquipmentId(value: string): value is EquipmentId {
  return (equipmentIds as readonly string[]).includes(value);
}
