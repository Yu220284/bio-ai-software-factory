"use client";

import type { ReactNode } from "react";
import { CheckoutButton } from "@/components/checkout-button";
import { ExternalLink } from "@/components/external-link";
import { Section, SectionIntro } from "@/components/section";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site";

function rfsHref(id: string): string {
  if (id === "own") return site.rfs.own;
  if (id === "vertical") return site.rfs.vertical;
  return site.rfs.airgap;
}

export function Business() {
  const { t } = useI18n();
  const plan = t.plan;

  return (
    <Section id="plan" tone="sand">
      <SectionIntro kicker={plan.kicker} title={plan.title} lede={plan.lede} />

      <div className="mt-14 grid min-w-0 gap-12 lg:grid-cols-12">
        <nav aria-label={plan.indexLabel} className="min-w-0 lg:col-span-3">
          <ol className="flex max-w-full gap-2 overflow-x-auto lg:sticky lg:top-24 lg:flex-col">
            {plan.sections.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex items-baseline gap-3 py-1 text-sm whitespace-nowrap text-ink-soft hover:text-ink"
                >
                  <span className="mono text-[11px] text-phosphor">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-16 lg:col-span-9">
          <PlanBlock id="problem" title={plan.problem.title}>
            {plan.problem.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </PlanBlock>

          <PlanBlock id="solution" title={plan.solution.title}>
            {plan.solution.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
            <p className="mono text-[11px] tracking-[0.14em] text-muted uppercase">
              {plan.solution.rfsIntro}
            </p>
            <ul className="space-y-4">
              {plan.solution.rfs.map((item) => (
                <li key={item.id} className="border-l-2 border-phosphor pl-4">
                  <p className="text-sm text-ink">
                    <ExternalLink href={rfsHref(item.id)}>{item.title}</ExternalLink>
                    <span className="text-muted"> · {item.by}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.note}</p>
                </li>
              ))}
            </ul>
          </PlanBlock>

          <PlanBlock id="gtm" title={plan.gtm.title}>
            {plan.gtm.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </PlanBlock>

          <PlanBlock id="platform" title={plan.platform.title}>
            {plan.platform.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </PlanBlock>

          <PlanBlock id="revenue" title={plan.revenue.title}>
            <p className="border border-signal/40 bg-[#f8f1e6] px-4 py-3 text-sm leading-relaxed text-signal">
              {plan.revenue.banner}
            </p>
            <div className="grid min-w-0 gap-4 md:grid-cols-3">
              {plan.revenue.tiers.map((tier) => (
                <article
                  key={tier.id}
                  className="flex min-w-0 flex-col border border-line bg-paper p-5"
                >
                  <p className="mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    {tier.audience}
                  </p>
                  <h4 className="font-display mt-2 text-3xl text-ink">{tier.name}</h4>
                  <p className="mt-3 text-base font-medium text-ink">{tier.price}</p>
                  <ul className="mt-4 space-y-2">
                    {tier.points.map((point) => (
                      <li key={point} className="text-sm leading-relaxed text-ink-soft">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">{plan.revenue.privacy}</p>
                  {tier.id === "pro" ? (
                    <div className="mt-4 border-t border-line pt-4">
                      <CheckoutButton />
                    </div>
                  ) : null}
                  {tier.illustrative ? (
                    <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink-soft">
                      {tier.illustrative}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
            <dl className="space-y-5">
              {plan.revenue.rows.map((row) => (
                <div key={row.label} className="border-t border-line pt-4">
                  <dt className="text-sm font-medium text-ink">{row.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{row.body}</dd>
                </div>
              ))}
            </dl>
          </PlanBlock>

          <PlanBlock id="roadmap" title={plan.roadmap.title}>
            <ol className="space-y-5">
              {plan.roadmap.items.map((item, index) => (
                <li key={`${item.when}-${index}`} className="grid grid-cols-[5.5rem_1fr] gap-3 border-t border-line pt-4">
                  <span className="mono text-xs tracking-[0.12em] text-phosphor uppercase">
                    {item.when}
                  </span>
                  <span className="text-sm leading-relaxed text-ink-soft">{item.body}</span>
                </li>
              ))}
            </ol>
          </PlanBlock>

          <PlanBlock id="why-now" title={plan.why.title}>
            <ol className="space-y-6">
              {plan.why.points.map((point, index) => (
                <li key={point.title}>
                  <h4 className="text-base font-medium text-ink">
                    <span className="mono mr-2 text-xs text-phosphor">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {point.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{point.body}</p>
                </li>
              ))}
            </ol>
          </PlanBlock>
        </div>
      </div>
    </Section>
  );
}

function PlanBlock({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h3 className="font-display text-3xl text-ink md:text-4xl">{title}</h3>
      {children}
    </section>
  );
}
