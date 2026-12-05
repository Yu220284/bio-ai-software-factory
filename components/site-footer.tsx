"use client";

import { Mark } from "@/components/mark";
import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="bg-panel text-cream">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="flex items-center gap-2">
              <Mark className="size-6 text-phosphor-bright" />
              <span className="wordmark text-2xl text-cream">MedCode</span>
            </p>
            <p className="mt-2 text-xs tracking-[0.08em] text-phosphor-bright uppercase">{t.descriptor}</p>
            <p className="mt-4 text-sm leading-relaxed text-cream-dim">{t.footer.workingName}</p>
          </div>
          <nav aria-label={t.primaryNav} className="flex flex-wrap gap-x-5 gap-y-2">
            {t.nav.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-cream hover:text-white">
                {item.label}
              </a>
            ))}
            <a href="#contact" className="text-sm text-cream hover:text-white">
              {t.contact.kicker}
            </a>
          </nav>
        </div>
        <p className="mt-10 max-w-xl text-sm leading-relaxed text-cream-dim">{t.footer.hack}</p>
        <p className="mt-6 border-t border-cream/15 pt-6 text-xs leading-relaxed text-cream-dim">
          {t.footer.meta}
        </p>
      </div>
    </footer>
  );
}
