"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { DictateButton } from "@/components/dictate-button";
import { SaveSpecButton } from "@/components/save-spec-button";
import { Button } from "@/components/ui/button";
import { Workspace } from "@/components/workspace";
import { appIds, equipmentIds, type AppId, type EquipmentId } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import {
  readRecommendResponse,
  rulesRecommendation,
  type RecommendResponse,
} from "@/lib/recommend";
import { site } from "@/lib/site";
import { gearFor, kindForApp, type WorkspaceKind } from "@/lib/workspace";

// The live Cellinone app. Set NEXT_PUBLIC_CELLINONE_APP_URL to its production URL;
// without it the store opens cellinone.com. Vercel share links expire, so none is hard-coded here.
const CELLINONE_APP_URL = process.env.NEXT_PUBLIC_CELLINONE_APP_URL?.trim() || site.cellinone;

const SPLASH_KEY = "MedCode-splash";
const SPLASH_EVENT = "MedCode-splash";

type OpenWorkspace =
  | { mode: "catalog"; id: AppId }
  | { mode: "custom"; title: string }
  | null;

function splashHidden(): boolean {
  try {
    return sessionStorage.getItem(SPLASH_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribeSplash(onChange: () => void) {
  window.addEventListener(SPLASH_EVENT, onChange);
  return () => window.removeEventListener(SPLASH_EVENT, onChange);
}

export function Dashboard() {
  const { t, lang } = useI18n();
  const store = t.store;
  const splashHiddenNow = useSyncExternalStore(subscribeSplash, splashHidden, () => false);
  const [dismissed, setDismissed] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const [needs, setNeeds] = useState("");
  const [equipment, setEquipment] = useState<EquipmentId>("evident");
  const [pending, setPending] = useState(false);
  const [payload, setPayload] = useState<RecommendResponse | null>(null);
  const [open, setOpen] = useState<OpenWorkspace>(null);

  function enter() {
    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      /* private mode */
    }
    setDismissed(true);
    window.dispatchEvent(new Event(SPLASH_EVENT));
  }

  function scrollShelf(direction: number) {
    const node = scroller.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({
      left: direction * Math.min(320, node.clientWidth * 0.85),
      behavior: reduce ? "auto" : "smooth",
    });
  }

  function openCatalog(id: AppId) {
    if (id === "cellinone") {
      // Open the real Cellinone app, not the in-store sample workspace.
      window.open(CELLINONE_APP_URL, "_blank", "noopener,noreferrer");
      return;
    }
    setOpen({ mode: "catalog", id });
  }

  function openCustom(titleSource: string) {
    const line = titleSource.trim().split("\n")[0]?.trim().slice(0, 48);
    setOpen({
      mode: "custom",
      title: line || (lang === "ja" ? "この依頼のソフトウェア" : "Software for this order"),
    });
  }

  useEffect(() => {
    if (!open) return;
    document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [open]);

  async function onSearch(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setPayload(null);
    setOpen(null);
    const local = rulesRecommendation(needs, equipment, lang, false);
    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ needs, equipment, lang }),
      });
      const data: unknown = await response.json();
      const next = readRecommendResponse(data) ?? local;
      setPayload(next);
      if (next.items.length === 0) openCustom(needs);
    } catch {
      setPayload(local);
      if (local.items.length === 0) openCustom(needs);
    } finally {
      setPending(false);
    }
  }

  const gear = gearFor(equipment);
  const workspace =
    open?.mode === "catalog"
      ? {
          kind: kindForApp(open.id) as WorkspaceKind,
          title: store.apps[open.id].name,
        }
      : open?.mode === "custom"
        ? { kind: "custom" as const, title: open.title }
        : null;

  return (
    <>
      {splashHiddenNow || dismissed ? null : (
        <div className="splash-bg fixed inset-0 z-[80] flex items-center justify-center px-6 text-cream">
          <div className="max-w-xl text-center">
            <p className="kicker kicker-on-dark">{store.splashKicker}</p>
            <p className="wordmark mt-6 text-6xl text-cream sm:text-7xl">MedCode</p>
            <p className="mt-6 text-lg leading-relaxed text-cream-dim">{store.splashLine}</p>
            <Button type="button" variant="inverse" className="mt-8" onClick={enter}>
              {store.enter}
            </Button>
          </div>
        </div>
      )}

      <section id="store" className="dash-bg scroll-mt-20 px-5 py-16 text-cream md:px-8 md:py-24">
        <div className="mx-auto w-full min-w-0 max-w-6xl">
          <p className="kicker kicker-on-dark">{store.kicker}</p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl leading-tight text-cream md:text-6xl">
            {store.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream-dim">{store.lede}</p>

          <div className="mt-10 flex items-center justify-between gap-4">
            <h2 className="text-sm font-medium text-cream">{store.shelfLabel}</h2>
            <div className="flex gap-2">
              <Button type="button" size="sm" variant="outlineLight" onClick={() => scrollShelf(-1)}>
                {store.prev}
              </Button>
              <Button type="button" size="sm" variant="outlineLight" onClick={() => scrollShelf(1)}>
                {store.next}
              </Button>
            </div>
          </div>
          <div
            ref={scroller}
            className="mt-4 flex w-full min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
            tabIndex={0}
            aria-label={store.shelfLabel}
          >
            {appIds.map((id) => (
              <article
                key={id}
                className="flex w-64 shrink-0 snap-start flex-col border border-cream/20 bg-panel/70 p-5"
              >
                <h3 className="font-display text-2xl text-cream">{store.apps[id].name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-dim">
                  {store.apps[id].blurb}
                </p>
                <Button
                  type="button"
                  size="sm"
                  variant="inverse"
                  className="mt-4"
                  onClick={() => openCatalog(id)}
                >
                  {store.use}
                </Button>
              </article>
            ))}
          </div>

          <form
            id="search"
            className="scroll-mt-24 mt-14 grid gap-4 border border-cream/20 bg-panel/60 p-5 md:p-8"
            aria-busy={pending}
            onSubmit={onSearch}
          >
            <div>
              <h2 className="font-display text-3xl text-cream">{store.searchTitle}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream-dim">{store.searchLede}</p>
            </div>
            <label className="block text-sm text-cream">
              {store.needsLabel}
              <textarea
                className="mt-2 min-h-24 w-full border border-cream/25 bg-panel px-3 py-2 text-cream"
                value={needs}
                placeholder={store.needsPlaceholder}
                onChange={(event) => setNeeds(event.target.value)}
              />
            </label>
            <DictateButton
              lang={lang}
              tone="dark"
              copy={store}
              onText={(text) => setNeeds((current) => joinText(current, text))}
            />
            <label className="block text-sm text-cream">
              {store.makerLabel}
              <select
                className="mt-2 h-11 w-full border border-cream/25 bg-panel px-3 text-cream"
                value={equipment}
                onChange={(event) => setEquipment(event.target.value as EquipmentId)}
              >
                {equipmentIds.map((id) => (
                  <option key={id} value={id}>
                    {store.makers[id]}
                  </option>
                ))}
              </select>
            </label>
            <div>
              <Button type="submit" variant="inverse" disabled={pending}>
                {store.search}
              </Button>
            </div>

            {pending ? (
              <p className="text-sm text-cream-dim" role="status">
                {store.loading}
              </p>
            ) : null}

            {payload && !pending ? (
              <div aria-live="polite">
                <h3 className="text-sm font-medium text-cream">{store.resultsTitle}</h3>
                {payload.items.length > 0 ? (
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {payload.items.map((item) => (
                      <li key={item.id} className="border border-cream/20 px-4 py-3">
                        <p className="font-medium text-cream">{store.apps[item.id].name}</p>
                        <p className="mt-1 text-sm leading-relaxed text-cream-dim">{item.reason}</p>
                        <p className="mt-1 text-sm leading-relaxed text-cream-dim">
                          {store.apps[item.id].blurb}
                        </p>
                        <Button
                          type="button"
                          size="sm"
                          variant="inverse"
                          className="mt-3"
                          onClick={() => openCatalog(item.id)}
                        >
                          {store.use}
                        </Button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-cream-dim">{store.created}</p>
                )}
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm text-cream">{store.bespokeTitle}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-cream-dim">{store.bespokeLede}</p>
                  <pre className="mono mt-4 max-h-80 max-w-full overflow-auto border border-cream/20 p-4 text-xs leading-relaxed text-cream">
                    {payload.spec}
                  </pre>
                  <SaveSpecButton kind="lab" name={store.bespokeTitle} yaml={payload.spec} tone="dark" />
                </details>
              </div>
            ) : null}
          </form>

          {workspace ? (
            <Workspace
              kind={workspace.kind}
              title={workspace.title}
              format={gear.format}
              maker={gear.maker}
              order={needs.trim()}
              lang={lang}
              copy={store}
              onClose={() => setOpen(null)}
            />
          ) : null}
        </div>
      </section>
    </>
  );
}

function joinText(current: string, extra: string): string {
  const next = extra.trim();
  if (!next) return current;
  return current.trim() ? `${current.trim()} ${next}` : next;
}
