"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { ClientCopy } from "@/lib/i18n/dictionaries";
import { localizeHref } from "@/lib/i18n/routes";
import type { ImageAlts } from "@/lib/i18n/types";

/** year: the year the page was rendered on the server (footer copyright; the browser moves it on by itself). */
type I18nValue = { locale: Locale; copy: ClientCopy; alts: ImageAlts; year: number };

const I18nContext = createContext<I18nValue | null>(null);

/** Set once in app/[lang]/layout.tsx with the language of the page and the texts client components need. */
export function I18nProvider({ value, children }: { value: I18nValue; children: ReactNode }) {
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}

/** Internal links written in Portuguese ("/suites", "/#localizacao") for the language of the page. */
export function useLocalizedHref() {
  const { locale } = useI18n();
  return (href: string) => localizeHref(locale, href);
}
