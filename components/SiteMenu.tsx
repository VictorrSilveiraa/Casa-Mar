"use client";

import type { CSSProperties, Ref } from "react";
import Link from "next/link";
import type { ImageKey } from "@/lib/images";
import { glideHome } from "./HomeLink";
import { useI18n, useLocalizedHref } from "./I18nProvider";
import { LanguageList } from "./LanguageSwitcher";
import { ReserveLink } from "./ReserveLink";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./SiteMenu.module.css";

/**
 * closed   → not rendered on screen (display: none), photos never load before the first open.
 * entering → painted folded into the top-left corner for one frame.
 * open     → the panel unfolds, the photos come into focus, the links rise one by one.
 * leaving  → links leave bottom-up, photos blur out, the panel folds back into the corner.
 */
export type MenuState = "closed" | "entering" | "open" | "leaving";

type Props = { state: MenuState; onClose: () => void; onNavigate: () => void; ref?: Ref<HTMLDivElement> };

const order = (index: number, total: number) => ({ "--i": index, "--r": total - 1 - index }) as CSSProperties;

export function SiteMenu({ state, onClose, onNavigate, ref }: Props) {
  const { copy: { menu: copy } } = useI18n();
  const href = useLocalizedHref();
  const total = copy.primary.length + copy.secondary.length + 3;
  let index = 0;
  return (
    <div className={styles.menu} data-state={state} id="site-menu">
      <div className={styles.backdrop} aria-hidden="true" onClick={onClose} />
      <div ref={ref} className={styles.panel} role="dialog" aria-modal="true" aria-label={copy.panelLabel}>
        <div className={styles.body}>
          <nav className={styles.primary} aria-label={copy.primaryLabel} data-quiet>
            {copy.primary.map((item) => (
              <Link key={item.href} href={href(item.href)} onClick={(event) => { onNavigate(); if (item.href === "/") glideHome(event); }} className={styles.item} data-menu-item style={order(index++, total)}>{item.label}</Link>
            ))}
          </nav>
          <nav className={styles.secondary} aria-label={copy.secondaryLabel} data-quiet>
            {copy.secondary.map((item) => (
              <Link key={item.href} href={href(item.href)} onClick={onNavigate} className={styles.item} data-menu-item style={order(index++, total)}>{item.label}</Link>
            ))}
            <span className={styles.item} data-menu-item style={order(index++, total)}><ReserveLink source="menu" onClick={onNavigate}>{copy.reserve}</ReserveLink></span>
          </nav>
          {/* Idiomas (11/12/2026): no celular é aqui que se troca o idioma, logo abaixo das seções. */}
          <LanguageList className={styles.item} style={order(index++, total)} onNavigate={onNavigate} />
          <div className={`${styles.signature} ${styles.item}`} data-menu-item style={order(index++, total)}>
            <p className={styles.brand}>{copy.brand}</p>
            <p className={styles.statement}>{copy.statement}</p>
          </div>
        </div>
        <ul className={styles.features} aria-label={copy.photosLabel}>
          {copy.features.map((feature, position) => (
            <li key={feature.href} className={styles.feature} style={{ "--p": position } as CSSProperties}>
              <Link href={href(feature.href)} onClick={onNavigate}>
                <span className={styles.photo}>{state !== "closed" && <ResponsiveImage image={feature.image as ImageKey} sizes="(max-width: 899px) 46vw, 24vw" />}</span>
                <span className={styles.caption}>{feature.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
