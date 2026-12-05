"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Section, SectionIntro } from "@/components/section";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Pipeline() {
  const { t } = useI18n();
  const stages = t.pipeline.stages;
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const stage = stages[active] ?? stages[0];

  function move(next: number, focus: boolean) {
    const index = (next + stages.length) % stages.length;
    setActive(index);
    if (focus) {
      document.getElementById(`stage-tab-${index}`)?.focus();
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      move(index + 1, true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      move(index - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      move(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      move(stages.length - 1, true);
    }
  }

  function onClick(index: number) {
    setActive(index);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      panelRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "nearest",
      });
    }
  }

  if (!stage) return null;

  return (
    <Section id="factory">
      <SectionIntro
        kicker={t.pipeline.kicker}
        title={t.pipeline.title}
        lede={t.pipeline.lede}
      />

      <div
        role="tablist"
        aria-label={t.pipeline.listLabel}
        aria-orientation="horizontal"
        className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8"
      >
        {stages.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              id={`stage-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="stage-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => onClick(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "flex min-h-16 flex-col items-start justify-center border px-3 py-2 text-left",
                selected
                  ? "border-ink bg-ink text-cream"
                  : "border-line bg-card text-ink hover:border-ink/40",
              )}
            >
              <span
                className={cn(
                  "mono text-[11px]",
                  selected ? "text-phosphor-bright" : "text-phosphor",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-1 text-sm font-medium">{item.short}</span>
            </button>
          );
        })}
      </div>

      <div
        ref={panelRef}
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${active}`}
        tabIndex={0}
        className="mt-4 scroll-mt-24 border border-line bg-card p-6 md:p-8"
      >
        <p className="mono text-xs tracking-[0.14em] text-phosphor uppercase">
          {stage.agent}
        </p>
        <h3 className="font-display mt-3 text-3xl leading-tight text-ink md:text-4xl">
          {stage.title}
        </h3>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
          {stage.body}
        </p>
        <dl className="mt-8 grid gap-6 border-t border-line pt-6 md:grid-cols-2">
          <div>
            <dt className="mono text-[11px] tracking-[0.14em] text-muted uppercase">
              {t.pipeline.reads}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink">{stage.reads}</dd>
          </div>
          <div>
            <dt className="mono text-[11px] tracking-[0.14em] text-muted uppercase">
              {t.pipeline.emits}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink">{stage.emits}</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
