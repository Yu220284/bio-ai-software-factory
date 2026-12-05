"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { copy, type Lang } from "@/lib/copy";

const STORAGE_KEY = "biofactory-lang";
const CHANGE_EVENT = "biofactory-lang";

let memory: Lang | null = null;

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function readLang(): Lang {
  if (memory) return memory;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "ja" || stored === "en") return stored;
  } catch {
    return "en";
  }
  return "en";
}

function getServerSnapshot(): Lang {
  return "en";
}

export function setLang(next: Lang) {
  memory = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode or denied storage */
  }
  document.documentElement.lang = next;
  document.title = copy[next].metaTitle;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof copy)["en"];
};

const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy[lang].metaTitle;
  }, [lang]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang,
      t: copy[lang],
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n must be used within LanguageProvider");
  }
  return value;
}
