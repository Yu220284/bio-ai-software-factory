"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DictateButton } from "@/components/dictate-button";
import { Button } from "@/components/ui/button";
import type { Copy, Lang } from "@/lib/copy";
import {
  fretRatio,
  measurementsCsv,
  sampleField,
  visibleCells,
  type SampleCell,
  type WorkspaceKind,
} from "@/lib/workspace";

type StoreCopy = Copy["store"];

export function Workspace({
  kind,
  title,
  format,
  maker,
  order,
  lang,
  copy,
  onClose,
}: {
  kind: WorkspaceKind;
  title: string;
  format: string;
  maker: string;
  order: string;
  lang: Lang;
  copy: StoreCopy;
  onClose: () => void;
}) {
  const panel = copy.workspace;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cells = useMemo(() => sampleField(`${kind}:${title}:${format}`), [kind, title, format]);
  const [channels, setChannels] = useState({ dapi: true, gfp: true, rfp: true });
  const [count, setCount] = useState<number | null>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [role, setRole] = useState("");
  const imaging = kind !== "emr";
  const showSegment = kind === "cellinone" || kind === "cellpose" || kind === "custom";
  const showFret = kind === "cellinone" || kind === "fret" || kind === "custom";

  useEffect(() => {
    if (!imaging) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ratioPx = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.floor(width * ratioPx);
    canvas.height = Math.floor(height * ratioPx);
    context.setTransform(ratioPx, 0, 0, ratioPx, 0, 0);
    context.fillStyle = "#071422";
    context.fillRect(0, 0, width, height);
    for (const cell of cells) drawCell(context, cell, width, height, channels);
  }, [cells, channels, imaging]);

  function segment() {
    setCount(visibleCells(cells, channels).length);
  }

  function measureFret() {
    setRatio(fretRatio(visibleCells(cells, channels)));
  }

  function exportFile() {
    const text =
      kind === "emr"
        ? `role,note\n${csvCell(role)},${csvCell(notes)}`
        : measurementsCsv(visibleCells(cells, channels));
    const blob = new Blob([text], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = kind === "emr" ? "visit-note.csv" : "sample-field.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section id="workspace" className="scroll-mt-24 mt-6 border border-cream/25 bg-[#071422]">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-cream/15 px-4 py-4">
        <div>
          <p className="text-xs tracking-wide text-phosphor-bright">
            {kind === "custom" ? panel.customKicker : panel.catalogKicker}
          </p>
          <h3 className="font-display mt-1 text-3xl text-cream">{title}</h3>
          <p className="mt-1 text-xs text-cream-dim">
            {panel.onPrem}
            {imaging ? ` · ${maker} · ${format}` : null}
          </p>
        </div>
        <Button type="button" size="sm" variant="outlineLight" onClick={onClose}>
          {panel.close}
        </Button>
      </header>

      <div className="grid gap-0 lg:grid-cols-[200px_minmax(0,1fr)_240px]">
        <aside className="border-b border-cream/15 px-4 py-4 text-sm text-cream-dim lg:border-r lg:border-b-0">
          {order ? <p className="leading-relaxed">{order}</p> : null}
          {imaging ? <p className="mt-3 leading-relaxed">{panel.sample}</p> : null}
        </aside>

        <div className="min-w-0 px-4 py-4">
          {imaging ? (
            <canvas
              ref={canvasRef}
              className="h-72 w-full bg-[#071422]"
              aria-label={title}
            />
          ) : (
            <div className="grid gap-3">
              <label className="block text-sm text-cream">
                {panel.role}
                <input
                  className="mt-2 h-11 w-full border border-cream/25 bg-panel px-3 text-cream"
                  value={role}
                  placeholder={panel.rolePlaceholder}
                  onChange={(event) => setRole(event.target.value)}
                />
              </label>
              <label className="block text-sm text-cream">
                {panel.visit}
                <textarea
                  className="mt-2 min-h-40 w-full border border-cream/25 bg-panel px-3 py-2 text-cream"
                  value={notes}
                  placeholder={panel.chartPlaceholder}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </label>
            </div>
          )}
        </div>

        <aside className="border-t border-cream/15 px-4 py-4 lg:border-t-0 lg:border-l">
          {imaging ? (
            <fieldset>
              <legend className="text-sm text-cream">{panel.channels}</legend>
              <div className="mt-2 grid gap-2 text-sm text-cream-dim">
                {(
                  [
                    ["dapi", panel.dapi],
                    ["gfp", panel.gfp],
                    ["rfp", panel.rfp],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={channels[key]}
                      onChange={(event) =>
                        setChannels((current) => ({ ...current, [key]: event.target.checked }))
                      }
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}

          <div className="mt-4 grid gap-2">
            {showSegment ? (
              <Button type="button" size="sm" variant="inverse" onClick={segment}>
                {panel.segment}
              </Button>
            ) : null}
            {showFret ? (
              <Button type="button" size="sm" variant="outlineLight" onClick={measureFret}>
                {panel.fret}
              </Button>
            ) : null}
            <Button type="button" size="sm" variant="outlineLight" onClick={exportFile}>
              {panel.export}
            </Button>
          </div>

          {count !== null ? (
            <p className="mt-3 text-sm tabular-nums text-cream">
              {panel.cells} {count}
            </p>
          ) : null}
          {ratio !== null ? (
            <p className="mt-1 text-sm tabular-nums text-cream">
              {panel.ratio} {ratio.toFixed(2)}
            </p>
          ) : null}

          {imaging ? (
            <label className="mt-4 block text-sm text-cream">
              {panel.notes}
              <textarea
                className="mt-2 min-h-24 w-full border border-cream/25 bg-panel px-3 py-2 text-cream"
                value={notes}
                placeholder={panel.notesPlaceholder}
                onChange={(event) => setNotes(event.target.value)}
              />
            </label>
          ) : null}
          <DictateButton
            lang={lang}
            tone="dark"
            copy={copy}
            onText={(text) => setNotes((current) => joinText(current, text))}
          />
        </aside>
      </div>
    </section>
  );
}

function drawCell(
  context: CanvasRenderingContext2D,
  cell: SampleCell,
  width: number,
  height: number,
  channels: { dapi: boolean; gfp: boolean; rfp: boolean },
) {
  const x = cell.x * width;
  const y = cell.y * height;
  const rx = cell.rx * width;
  const ry = cell.ry * height;
  context.save();
  context.translate(x, y);
  context.beginPath();
  context.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  const red = channels.rfp ? Math.round(180 * cell.rfp) : 0;
  const green = channels.gfp ? Math.round(190 * cell.gfp) : 0;
  const blue = channels.dapi ? Math.round(210 * cell.dapi) : 40;
  context.fillStyle = `rgba(${red}, ${green}, ${blue}, 0.85)`;
  context.fill();
  context.lineWidth = 1;
  context.strokeStyle = "rgba(244, 248, 251, 0.35)";
  context.stroke();
  context.restore();
}

function joinText(current: string, extra: string): string {
  const next = extra.trim();
  if (!next) return current;
  return current.trim() ? `${current.trim()} ${next}` : next;
}

function csvCell(value: string): string {
  return `"${value.replaceAll('"', '""')}"`;
}
