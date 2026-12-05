"use client";

import { Section, SectionIntro } from "@/components/section";
import { useI18n } from "@/lib/i18n";
import { marketData, type RegionShare, type ShareId } from "@/lib/market";
import { fill } from "@/lib/text";
import { cn } from "@/lib/utils";

export function Market() {
  const { t } = useI18n();

  return (
    <Section id="market">
      <SectionIntro kicker={t.market.kicker} title={t.market.title} lede={t.market.lede} />

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <RegionChart
          title={t.market.singapore}
          instruments={marketData.singapore.instruments}
          facilities={marketData.singapore.facilities}
          shares={marketData.singapore.shares}
          instrumentLabel={t.market.instruments}
          facilityLabel={t.market.facilities}
          shareLabel={t.market.shareLabel}
          names={t.market.makers}
        />
        <RegionChart
          title={t.market.california}
          instruments={marketData.california.instruments}
          facilities={marketData.california.facilities}
          shares={marketData.california.shares}
          instrumentLabel={t.market.instruments}
          facilityLabel={t.market.facilities}
          shareLabel={t.market.shareLabel}
          names={t.market.makers}
        />
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">{t.market.chartNote}</p>

      <div className="mt-12 border border-line bg-card p-6 md:p-8">
        <h3 className="font-display text-3xl text-ink">{t.market.implicationTitle}</h3>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
          {t.market.implication}
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {t.market.formats.map((item) => (
            <li key={item.ext} className="border border-line px-3 py-3">
              <p className="mono text-xl text-phosphor">{item.ext}</p>
              <p className="mt-1 text-sm text-ink">{item.maker}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function RegionChart({
  title,
  instruments,
  facilities,
  shares,
  instrumentLabel,
  facilityLabel,
  shareLabel,
  names,
}: {
  title: string;
  instruments: number;
  facilities: number;
  shares: readonly RegionShare[];
  instrumentLabel: string;
  facilityLabel: string;
  shareLabel: string;
  names: Record<ShareId, string>;
}) {
  const named = shares.filter((share) => share.id !== "remainder");
  const top = Math.max(...named.map((share) => share.pct));

  return (
    <div>
      <h3 className="font-display text-3xl text-ink">{title}</h3>
      <p className="mt-2 text-sm text-ink-soft">
        {fill(instrumentLabel, { count: instruments })}
        <span aria-hidden="true"> · </span>
        {fill(facilityLabel, { count: facilities })}
      </p>
      <p className="mono mt-6 text-[11px] tracking-[0.14em] text-muted uppercase">
        {shareLabel}
      </p>
      <ul className="mt-4 space-y-3">
        {shares.map((share) => {
          const lead = share.id !== "remainder" && share.pct === top;
          return (
            <li key={share.id}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className={lead ? "font-medium text-ink" : "text-ink-soft"}>
                  {names[share.id]}
                </span>
                <span className="mono text-ink">{share.pct}%</span>
              </div>
              <div className="mt-1.5 h-2 bg-line" aria-hidden="true">
                <div
                  className={cn(
                    "h-full",
                    share.id === "remainder" ? "bg-ink/25" : lead ? "bg-phosphor" : "bg-ink/55",
                  )}
                  style={{ width: `${share.pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
