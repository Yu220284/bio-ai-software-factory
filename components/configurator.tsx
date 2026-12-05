"use client";

import { useState } from "react";
import { Section, SectionIntro } from "@/components/section";
import { Button } from "@/components/ui/button";
import {
  analysisIds,
  buildSpec,
  buildSummary,
  buildTrace,
  cloneConfig,
  formatFor,
  fretMissing,
  makerIds,
  presets,
  sameConfig,
  selectedAnalyses,
  sensorIds,
  toggleItem,
  type AnalysisId,
  type LabConfig,
  type MakerId,
  type PresetId,
  type SensorId,
} from "@/lib/lab";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const presetOrder: PresetId[] = ["cellinone", "segment", "zeiss"];

export function Configurator() {
  const { t } = useI18n();
  const demo = t.demo;
  const [config, setConfig] = useState<LabConfig>(() =>
    cloneConfig(presets.cellinone),
  );
  const [copiedSpec, setCopiedSpec] = useState<string | null>(null);
  const [copyFailed, setCopyFailed] = useState(false);

  const summary = buildSummary(config, demo);
  const spec = buildSpec(config, demo);
  const trace = buildTrace(config, demo);
  const missing = fretMissing(config);
  const format = formatFor(config.maker);
  const copied = copiedSpec === spec && !copyFailed;

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(spec);
      setCopiedSpec(spec);
      setCopyFailed(false);
    } catch {
      setCopiedSpec(null);
      setCopyFailed(true);
    }
  }

  return (
    <Section id="demo" tone="sand">
      <SectionIntro kicker={demo.kicker} title={demo.title} lede={demo.lede} />

      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <span className="mono text-[11px] tracking-[0.14em] text-muted uppercase">
          {demo.presetsLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          {presetOrder.map((id) => {
            const active = sameConfig(config, presets[id]);
            return (
              <Button
                key={id}
                type="button"
                size="sm"
                variant={active ? "primary" : "outline"}
                aria-pressed={active}
                onClick={() => {
                  setConfig(cloneConfig(presets[id]));
                  setCopyFailed(false);
                }}
              >
                {demo.presets[id]}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
        <div className="space-y-8 border border-line bg-card p-5 md:p-6">
          <fieldset>
            <legend className="text-sm font-medium text-ink">{demo.makerLegend}</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {makerIds.map((id) => (
                <MakerOption
                  key={id}
                  id={id}
                  checked={config.maker === id}
                  name={demo.makers[id].name}
                  model={demo.makers[id].model}
                  format={demo.makers[id].format}
                  hint={demo.makers[id].hint}
                  onChange={() => {
                    setConfig({ ...config, maker: id });
                    setCopyFailed(false);
                  }}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-medium text-ink">{demo.sensorLegend}</legend>
            <div className="mt-3 space-y-2">
              {sensorIds.map((id) => (
                <CheckOption
                  key={id}
                  checked={config.sensors.includes(id)}
                  label={demo.sensors[id].label}
                  hint={demo.sensors[id].hint}
                  onChange={() => {
                    setConfig({
                      ...config,
                      sensors: toggleItem(config.sensors, id) as SensorId[],
                    });
                    setCopyFailed(false);
                  }}
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-medium text-ink">
              {demo.analysisLegend}
            </legend>
            <div className="mt-3 space-y-2">
              {analysisIds.map((id) => (
                <CheckOption
                  key={id}
                  checked={config.analyses.includes(id)}
                  label={demo.analyses[id].label}
                  hint={demo.analyses[id].hint}
                  onChange={() => {
                    setConfig({
                      ...config,
                      analyses: toggleItem(config.analyses, id) as AnalysisId[],
                    });
                    setCopyFailed(false);
                  }}
                />
              ))}
            </div>
          </fieldset>

          <label className="flex items-start gap-3 border border-line px-3 py-3 has-[:checked]:border-ink">
            <input
              type="checkbox"
              className="mt-1 size-4"
              checked={config.sharing}
              onChange={() => {
                setConfig({ ...config, sharing: !config.sharing });
                setCopyFailed(false);
              }}
            />
            <span>
              <span className="block text-sm font-medium text-ink">{demo.sharing}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {demo.sharingHelp}
              </span>
            </span>
          </label>
        </div>

        <div className="bg-panel p-5 text-cream md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mono text-[11px] tracking-[0.14em] text-phosphor-bright uppercase">
                {demo.specTitle}
              </p>
              <p className="font-display mt-2 text-5xl leading-none text-cream" aria-hidden="true">
                {format}
              </p>
            </div>
            <Button type="button" variant="inverse" size="sm" onClick={onCopy}>
              {copied ? demo.copied : demo.copy}
            </Button>
          </div>
          <p className="sr-only" aria-live="polite">
            {format}. {demo.residency}
            {copied ? ` ${demo.copied}` : ""}
            {copyFailed ? ` ${demo.copyFailed}` : ""}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-phosphor-bright">
            {demo.residency}
          </p>
          {missing ? (
            <p role="status" className="mt-3 border border-signal/50 bg-signal/10 px-3 py-2 text-sm leading-relaxed text-[#f0d2b4]">
              {demo.fretWarning}
            </p>
          ) : null}
          {copyFailed ? (
            <p role="status" className="mt-3 text-sm text-cream-dim">
              {demo.copyFailed}
            </p>
          ) : null}
          <p className="mt-4 text-sm leading-relaxed whitespace-pre-wrap text-cream-dim">
            {summary}
          </p>
          <pre className="mono mt-5 max-h-[28rem] overflow-x-hidden overflow-y-auto border border-cream/15 p-4 text-[12px] leading-relaxed break-words whitespace-pre-wrap text-cream">
            {spec}
          </pre>
          <h3 className="mt-6 text-sm font-medium text-cream">{demo.traceTitle}</h3>
          <ol className="mt-3 space-y-2">
            {trace.map((item, index) => (
              <li key={item.id} className="grid grid-cols-[2rem_1fr] gap-2 text-sm leading-relaxed text-cream-dim">
                <span className="mono text-phosphor-bright">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs leading-relaxed text-cream-dim">{demo.disclaimer}</p>
          <p className="sr-only">
            {selectedAnalyses(config).length === 0 ? demo.analysisNone : ""}
          </p>
        </div>
      </div>
    </Section>
  );
}

function MakerOption({
  id,
  checked,
  name,
  model,
  format,
  hint,
  onChange,
}: {
  id: MakerId;
  checked: boolean;
  name: string;
  model: string;
  format: string;
  hint: string;
  onChange: () => void;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer flex-col border px-3 py-3 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-phosphor",
        checked ? "border-ink bg-paper" : "border-line bg-card hover:border-ink/30",
      )}
    >
      <input
        className="sr-only"
        type="radio"
        name="microscope-maker"
        value={id}
        checked={checked}
        onChange={onChange}
      />
      <span className="mono text-lg leading-none text-phosphor">{format}</span>
      <span className="mt-2 text-sm font-medium text-ink">{name}</span>
      <span className="mt-1 text-xs leading-snug text-muted">{model}</span>
      <span className="mt-1 text-xs leading-snug text-ink-soft">{hint}</span>
    </label>
  );
}

function CheckOption({
  checked,
  label,
  hint,
  onChange,
}: {
  checked: boolean;
  label: string;
  hint: string;
  onChange: () => void;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 border px-3 py-3",
        checked ? "border-ink bg-paper" : "border-line bg-card hover:border-ink/30",
      )}
    >
      <input
        type="checkbox"
        className="mt-0.5 size-4"
        checked={checked}
        onChange={onChange}
      />
      <span>
        <span className="block text-sm font-medium text-ink">{label}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-muted">{hint}</span>
      </span>
    </label>
  );
}
