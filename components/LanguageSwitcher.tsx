"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { localeMeta, locales } from "@/lib/i18n/config";
import { parsePath, pathFor } from "@/lib/i18n/routes";
import { trackEvent } from "@/lib/analytics";
import { useI18n } from "./I18nProvider";
import styles from "./LanguageSwitcher.module.css";

/**
 * Seletor de idioma (11/12/2026, pedido do proprietário). Each option leads to the same page in the other language
 * (/suites → /en/suites, /quem-somos → /en/about); an address that is not a page (404) leads to the other home.
 * Links, not a form: they work without JavaScript, carry hreflang/lang (screen readers switch voice) and can be opened
 * in a new tab. Each language is written in itself (Português, English…), the way its speakers look for it.
 */
function useLanguageOptions() {
  const { locale } = useI18n();
  const page = parsePath(usePathname()).page ?? "home";
  return locales.map((code) => ({ code, href: pathFor(code, page), current: code === locale, ...localeMeta[code] }));
}

/**
 * Header (left of Reservar, from 640px): the current code and a small chevron; the list opens below it.
 * Disclosure pattern: Esc closes and returns focus, a click outside or Tab out of it closes, the chevron turns.
 */
export function LanguageMenu({ className = "" }: { className?: string }) {
  const { locale, copy } = useI18n();
  const options = useLanguageOptions();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div
      ref={root}
      className={`${styles.menu} ${className}`}
      data-open={open || undefined}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false); }}
    >
      <button ref={trigger} type="button" className={styles.trigger} aria-expanded={open} aria-controls={listId} data-underline onClick={() => setOpen((value) => !value)}>
        <span>{localeMeta[locale].short}</span>
        <span className={styles.srOnly}>, {copy.ui.language.label}: {localeMeta[locale].name}</span>
        <svg className={styles.chevron} viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
      </button>
      <ul id={listId} className={styles.panel} aria-label={copy.ui.language.menuLabel}>
        {options.map((option) => (
          <li key={option.code}>
            <a
              className={styles.option}
              href={option.href}
              hrefLang={option.htmlLang}
              lang={option.htmlLang}
              aria-current={option.current ? "true" : undefined}
              data-choice
              onClick={() => trackEvent("language_change", { from: locale, to: option.code, source: "header" })}
            >
              <span>{option.name}</span>
              <span className={styles.code} aria-hidden="true">{option.short}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Site menu (every width; on phones it is the place to change language): a labelled row with the four names. */
export function LanguageList({ className = "", style, onNavigate }: { className?: string; style?: CSSProperties; onNavigate?: () => void }) {
  const { locale, copy } = useI18n();
  const options = useLanguageOptions();
  return (
    <nav className={`${styles.list} ${className}`} style={style} aria-label={copy.ui.language.label}>
      <p className={styles.listLabel} aria-hidden="true">{copy.ui.language.label}</p>
      <ul className={styles.listItems}>
        {options.map((option) => (
          <li key={option.code}>
            <a
              className={styles.listOption}
              href={option.href}
              hrefLang={option.htmlLang}
              lang={option.htmlLang}
              aria-current={option.current ? "true" : undefined}
              data-choice
              onClick={() => { trackEvent("language_change", { from: locale, to: option.code, source: "menu" }); onNavigate?.(); }}
            >
              {option.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
