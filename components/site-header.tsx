"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AuthButton, type AuthStatus } from "@/components/auth-button";
import { Mark } from "@/components/mark";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import type { Lang } from "@/lib/copy";
import { supabaseEnv } from "@/lib/supabase/env";

export function SiteHeader() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [authStatus, setAuthStatus] = useState<AuthStatus>(
    supabaseEnv() ? null : "unavailable",
  );
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onHash = () => setOpen(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-cream focus:px-4 focus:py-2 focus:text-ink"
      >
        {t.skip}
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2 text-ink">
          <Mark className="size-6 text-phosphor" />
          <span className="wordmark text-xl leading-none">MedCode</span>
          <span className="hidden text-xs text-muted md:inline">{t.descriptor}</span>
        </a>

        <nav aria-label={t.primaryNav} className="hidden items-center gap-5 lg:flex">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-soft hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} setLang={setLang} label={t.lang.group} en={t.lang.en} ja={t.lang.ja} />
          <AuthButton onStatus={setAuthStatus} />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#store">{t.headerCta}</a>
          </Button>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 shrink-0 items-center px-3 text-sm whitespace-nowrap text-ink lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>
      {authStatus ? (
        <p role="status" className="border-t border-line px-5 py-2 text-sm leading-relaxed text-ink-soft">
          {authStatus === "unavailable" ? t.account.unavailable : t.account.callbackError}
        </p>
      ) : null}

      {open ? (
        <div
          id={menuId}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper lg:hidden"
        >
          <nav aria-label={t.menu} className="mx-auto flex max-w-6xl flex-col px-5 py-3 md:px-8">
            {t.nav.map((item, index) => (
              <a
                key={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                onClick={close}
                className="border-b border-line py-3 text-base text-ink last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <Button asChild className="mt-3 mb-2">
              <a href="#store" onClick={close}>
                {t.headerCta}
              </a>
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function LangSwitch({
  lang,
  setLang,
  label,
  en,
  ja,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  label: string;
  en: string;
  ja: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex h-9 items-center rounded-full border border-line p-0.5"
    >
      <LangButton active={lang === "en"} onClick={() => setLang("en")}>
        {en}
      </LangButton>
      <LangButton active={lang === "ja"} onClick={() => setLang("ja")}>
        {ja}
      </LangButton>
    </div>
  );
}

function LangButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        active
          ? "h-8 rounded-full bg-ink px-2.5 text-xs text-cream"
          : "h-8 rounded-full px-2.5 text-xs text-ink-soft hover:text-ink"
      }
    >
      {children}
    </button>
  );
}
