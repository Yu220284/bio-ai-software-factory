"use client";

import { ExternalLink } from "@/components/external-link";
import { Section, SectionIntro } from "@/components/section";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Products() {
  const { t } = useI18n();
  const cell = t.products.cellinone;
  const emr = t.products.emr;

  return (
    <Section id="products">
      <SectionIntro
        kicker={t.products.kicker}
        title={t.products.title}
        lede={t.products.lede}
      />

      <article className="mt-12 border border-line bg-card">
        <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker">{cell.status}</p>
            <h3 className="font-display mt-3 text-5xl text-ink">{cell.name}</h3>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">{cell.summary}</p>
            <p className="mt-5">
              <ExternalLink href={site.cellinone}>{cell.linkLabel}</ExternalLink>
            </p>
          </div>
          <ul className="space-y-3 lg:col-span-7">
            {cell.points.map((point) => (
              <li key={point} className="border-t border-line pt-3 text-sm leading-relaxed text-ink">
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-8 border-t border-line p-6 md:grid-cols-2 md:p-10">
          <div>
            <h4 className="text-sm font-medium text-ink">{cell.storyTitle}</h4>
            <ol className="mt-4 space-y-4">
              {cell.story.map((step) => (
                <li key={step.step} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="mono text-sm text-phosphor">{step.step}</span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{step.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                      {step.body}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h4 className="text-sm font-medium text-ink">{cell.tailorTitle}</h4>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{cell.tailor}</p>
          </div>
        </div>
      </article>

      <article className="mt-6 border border-line bg-card p-6 md:p-10">
        <p className="kicker">{emr.status}</p>
        <h3 className="font-display mt-3 text-4xl text-ink">{emr.name}</h3>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">{emr.summary}</p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {emr.points.map((point) => (
            <li key={point} className="border-t border-line pt-3 text-sm leading-relaxed text-ink">
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">{emr.note}</p>
      </article>
    </Section>
  );
}
