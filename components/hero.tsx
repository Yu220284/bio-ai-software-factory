"use client";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="panel-grid relative overflow-hidden text-cream">
      <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-16 md:px-8 md:pt-24 md:pb-20">
        <p className="kicker kicker-on-dark">{t.hero.kicker}</p>
        <h1 className="font-display mt-5 max-w-3xl text-[2.7rem] leading-[1.05] text-balance text-cream sm:text-6xl lg:text-[4.4rem]">
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream-dim sm:text-lg">
          {t.hero.lede}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="inverse">
            <a href="#demo">{t.hero.primary}</a>
          </Button>
          <Button asChild variant="outlineLight">
            <a href="#factory">{t.hero.secondary}</a>
          </Button>
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-cream-dim">
          {t.hero.note}
        </p>
        <dl className="mt-14 grid grid-cols-2 gap-px bg-cream/15 md:grid-cols-4">
          {t.hero.facts.map((fact) => (
            <div key={fact.label} className="bg-panel p-4">
              <dt className="mono text-[11px] tracking-[0.14em] text-phosphor-bright uppercase">
                {fact.label}
              </dt>
              <dd className="mt-2 text-sm leading-snug text-cream">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="h-0.5 bg-phosphor" aria-hidden="true" />
    </section>
  );
}
