import type { Copy } from "@/lib/copy";
import { fill } from "@/lib/text";

export const makerIds = ["evident", "zeiss", "nikon", "leica"] as const;
export const sensorIds = [
  "confocal",
  "spinning",
  "fret",
  "brightfield",
  "dic",
] as const;
export const analysisIds = [
  "cells",
  "nuclei",
  "ateam",
  "laconic",
  "export",
] as const;

export type MakerId = (typeof makerIds)[number];
export type SensorId = (typeof sensorIds)[number];
export type AnalysisId = (typeof analysisIds)[number];

export type LabConfig = {
  maker: MakerId;
  sensors: readonly SensorId[];
  analyses: readonly AnalysisId[];
  sharing: boolean;
};

export const presets = {
  cellinone: {
    maker: "evident",
    sensors: ["confocal", "fret"],
    analyses: ["cells", "nuclei", "ateam", "laconic", "export"],
    sharing: true,
  },
  segment: {
    maker: "evident",
    sensors: ["confocal"],
    analyses: ["cells", "nuclei", "export"],
    sharing: true,
  },
  zeiss: {
    maker: "zeiss",
    sensors: ["confocal", "fret", "spinning"],
    analyses: ["cells", "nuclei", "ateam", "export"],
    sharing: true,
  },
} as const satisfies Record<string, LabConfig>;

export type PresetId = keyof typeof presets;

const formats: Record<MakerId, string> = {
  evident: ".oir",
  zeiss: ".czi",
  nikon: ".nd2",
  leica: ".lif",
};

const sensorKeys: Record<SensorId, string> = {
  confocal: "confocal-fluorescence",
  spinning: "spinning-disk",
  fret: "fret-cfp-yfp",
  brightfield: "brightfield",
  dic: "dic",
};

const analysisYaml: Record<AnalysisId, string> = {
  cells: "  - cellpose-cells",
  nuclei: "  - cellpose-nuclei",
  ateam:
    "  - fret-ratio:\n      sensor: ATeam\n      analyte: ATP\n      channels: [CFP, YFP]",
  laconic:
    "  - fret-ratio:\n      sensor: Laconic\n      analyte: lactate\n      channels: [CFP, YFP]",
  export: "  - export: [csv, ome-tiff]",
};

export function cloneConfig(config: LabConfig): LabConfig {
  return {
    maker: config.maker,
    sensors: [...config.sensors],
    analyses: [...config.analyses],
    sharing: config.sharing,
  };
}

export function sameConfig(a: LabConfig, b: LabConfig): boolean {
  return (
    a.maker === b.maker &&
    a.sharing === b.sharing &&
    sameSet(a.sensors, b.sensors) &&
    sameSet(a.analyses, b.analyses)
  );
}

function sameSet<T>(a: readonly T[], b: readonly T[]): boolean {
  if (a.length !== b.length) return false;
  const left = new Set(a);
  return b.every((item) => left.has(item));
}

export function toggleItem<T>(list: readonly T[], item: T): T[] {
  return list.includes(item)
    ? list.filter((entry) => entry !== item)
    : [...list, item];
}

export function selectedSensors(config: LabConfig): SensorId[] {
  return sensorIds.filter((id) => config.sensors.includes(id));
}

export function selectedAnalyses(config: LabConfig): AnalysisId[] {
  return analysisIds.filter((id) => config.analyses.includes(id));
}

export function fretMissing(config: LabConfig): boolean {
  const wantsRatio =
    config.analyses.includes("ateam") || config.analyses.includes("laconic");
  return wantsRatio && !config.sensors.includes("fret");
}

export function formatFor(maker: MakerId): string {
  return formats[maker];
}

type DemoCopy = Copy["demo"];

export function buildSummary(config: LabConfig, demo: DemoCopy): string {
  const maker = demo.makers[config.maker];
  const sensors = selectedSensors(config).map((id) => demo.sensors[id].label);
  const analyses = selectedAnalyses(config).map(
    (id) => demo.analyses[id].label,
  );
  return [
    `${maker.name} · ${maker.model} · ${maker.format}`,
    sensors.length
      ? fill(demo.sensorLine, { list: sensors.join(", ") })
      : demo.sensorNone,
    analyses.length
      ? fill(demo.analysisLine, { list: analyses.join(", ") })
      : demo.analysisNone,
    demo.residency,
    config.sharing ? demo.sharingOn : demo.sharingOff,
  ].join("\n");
}

export function buildSpec(config: LabConfig, demo: DemoCopy): string {
  const maker = demo.makers[config.maker];
  const sensors = selectedSensors(config);
  const analyses = selectedAnalyses(config);
  const sensorBlock = sensors.length
    ? `sensors:\n${sensors.map((id) => `  - ${sensorKeys[id]}`).join("\n")}`
    : "sensors: []";
  const analysisBlock = analyses.length
    ? `analysis:\n${analyses.map((id) => analysisYaml[id]).join("\n")}`
    : "analysis: []";
  const flags = fretMissing(config)
    ? "flags:\n  - missing-fret-channels"
    : "flags: []";

  return [
    `# ${demo.yamlComment}`,
    "kind: research-lab",
    "residency: on-prem",
    "raw_data_egress: none",
    "microscope:",
    `  maker: ${maker.name}`,
    `  class: ${maker.model}`,
    `  format: ${maker.format}`,
    `  reader: ${maker.format}`,
    sensorBlock,
    analysisBlock,
    `sharing_server: ${config.sharing ? "lab-network" : "off"}`,
    flags,
    "pipeline: [intake, design, build, test, review, deploy, operate, maintain]",
  ].join("\n");
}

export function buildTrace(
  config: LabConfig,
  demo: DemoCopy,
): { id: string; text: string }[] {
  const maker = demo.makers[config.maker];
  const analyses = selectedAnalyses(config);
  const names = analyses.map((id) => demo.analyses[id].label).join(", ");
  const format = maker.format;
  const design = analyses.length
    ? fill(demo.trace.design, { format, nodeCount: analyses.length })
    : fill(demo.trace.designEmpty, { format });

  return [
    {
      id: "intake",
      text: fill(demo.trace.intake, {
        maker: maker.name,
        model: maker.model,
        format,
        sensorCount: selectedSensors(config).length,
        analysisCount: analyses.length,
      }),
    },
    { id: "design", text: design },
    {
      id: "build",
      text: fill(demo.trace.build, {
        format,
        moduleCount: analyses.length,
      }),
    },
    {
      id: "test",
      text: fill(demo.trace.test, {
        format,
        assertions: analyses.length ? names : demo.assertionsNone,
      }),
    },
    {
      id: "review",
      text: fretMissing(config) ? demo.trace.reviewBlock : demo.trace.review,
    },
    {
      id: "deploy",
      text: fill(demo.trace.deploy, {
        sharing: config.sharing ? demo.sharingOn : demo.sharingOff,
      }),
    },
    { id: "operate", text: demo.trace.operate },
    { id: "maintain", text: demo.trace.maintain },
  ];
}
