"use client";

import { ExternalLink } from "@/components/external-link";
import { Section } from "@/components/section";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Closing() {
  const { t } = useI18n();

  return (
    <Section tone="sand" className="py-16 md:py-24">
      <div className="grid gap-16 lg:grid-cols-2">
        <div id="team" className="scroll-mt-24">
          <p className="kicker">{t.team.kicker}</p>
          <h2 className="font-display mt-3 text-4xl text-ink md:text-5xl">{t.team.title}</h2>
          <p className="font-display mt-8 text-4xl leading-tight text-ink">{t.team.name}</p>
          <p className="mt-2 text-base text-ink-soft">{t.team.role}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">{t.team.bio}</p>
        </div>
        <div id="contact" className="scroll-mt-24">
          <p className="kicker">{t.contact.kicker}</p>
          <h2 className="font-display mt-3 text-4xl text-ink md:text-5xl">{t.contact.title}</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">{t.contact.body}</p>
          <p className="mt-8 text-lg">
            <ExternalLink href={site.github} className="mono text-ink">
              {t.contact.linkLabel}
            </ExternalLink>
          </p>
        </div>
      </div>
    </Section>
  );
}
