"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { brandAssets } from "@/lib/brand";
import { useI18n, useLocalizedHref } from "./I18nProvider";
import { LanguageMenu } from "./LanguageSwitcher";
import { ReserveLink } from "./ReserveLink";
import { SiteMenu, type MenuState } from "./SiteMenu";
import styles from "./Header.module.css";

/** Closing choreography length (SiteMenu.module.css): links leave, photos blur out, the panel folds into the corner. */
const CLOSE_MS = 1080;

/** solid: pages without a photo banner (contato) keep the light bar from the start. */
export function Header({ solid: alwaysSolid = false }: { solid?: boolean } = {}) {
  const { copy: { menu: copy, ui } } = useI18n();
  const href = useLocalizedHref();
  const [solid, setSolid] = useState(alwaysSolid);
  const [menu, setMenu] = useState<MenuState>("closed");
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const open = menu === "entering" || menu === "open";

  useEffect(() => {
    const onScroll = () => setSolid(alwaysSolid || window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [alwaysSolid]);

  // Hide while reading downward past the hero; any upward scroll, focus inside, or the hero brings it back.
  useEffect(() => {
    let lastY = window.scrollY;
    // Where the current direction began: smooth scrolling moves a few pixels per frame, so the distance is added up.
    let turnY = lastY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const heroBottom = document.querySelector<HTMLElement>("#topo")?.offsetHeight ?? window.innerHeight;
        if ((y - lastY) * (lastY - turnY) < 0) turnY = lastY;
        const delta = y - turnY;
        if (y <= heroBottom || delta < -8) setHidden(false);
        else if (delta > 4 && !header.current?.matches(":focus-within")) setHidden(true);
        lastY = y;
      });
    };
    const onFocus = () => setHidden(false);
    const element = header.current;
    window.addEventListener("scroll", onScroll, { passive: true });
    element?.addEventListener("focusin", onFocus);
    return () => { window.removeEventListener("scroll", onScroll); element?.removeEventListener("focusin", onFocus); window.cancelAnimationFrame(frame); };
  }, []);

  // "entering" paints the folded panel for one frame, so the unfold is a real transition.
  useEffect(() => {
    if (menu !== "entering") return;
    let second = 0;
    const first = window.requestAnimationFrame(() => { second = window.requestAnimationFrame(() => setMenu("open")); });
    return () => { window.cancelAnimationFrame(first); window.cancelAnimationFrame(second); };
  }, [menu]);

  // While open: page behind is inert and still, Esc closes, Tab stays inside the menu.
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("menu-open");
    const background = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
    background.forEach((element) => element.setAttribute("inert", ""));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeMenu(true); }
      if (event.key !== "Tab") return;
      const focusables = [toggle.current, ...Array.from(panel.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter(Boolean) as HTMLElement[];
      const current = focusables.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey && current <= 0) { event.preventDefault(); focusables.at(-1)?.focus(); }
      else if (!event.shiftKey && current === focusables.length - 1) { event.preventDefault(); focusables[0]?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.classList.remove("menu-open"); background.forEach((element) => element.removeAttribute("inert")); document.removeEventListener("keydown", onKey); };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const openMenu = () => {
    window.clearTimeout(timer.current);
    setMenu("entering");
    window.requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true }));
  };
  function closeMenu(returnFocus = false) {
    window.clearTimeout(timer.current);
    setMenu((state) => (state === "closed" ? state : "leaving"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => setMenu("closed"), reduced ? 160 : CLOSE_MS);
    if (returnFocus) toggle.current?.focus({ preventScroll: true });
  }

  // Dark logo while any part of the light panel is on screen (including the fold back).
  const logo = solid || menu !== "closed" ? brandAssets.header.solid : brandAssets.header.transparent;
  return (
    <header ref={header} className={`${styles.header} ${solid ? styles.solid : ""}`} data-menu={menu} data-hidden={hidden && menu === "closed" ? "true" : undefined}>
      <SiteMenu ref={panel} state={menu} onClose={() => closeMenu(true)} onNavigate={() => closeMenu(false)} />
      <div className={styles.inner}>
        <button ref={toggle} className={styles.menuToggle} type="button" aria-label={open ? copy.closeLabel : copy.openLabel} aria-expanded={open} aria-controls="site-menu" onClick={() => (open ? closeMenu() : openMenu())}>
          <span className={styles.lines} aria-hidden="true"><span /><span /></span>
          <span className={styles.toggleText} aria-hidden="true">
            <span className={styles.toggleOpen}>{copy.open}</span>
            <span className={styles.toggleClose}>{copy.close}</span>
          </span>
        </button>
        <Link href={href("/#topo")} className={styles.wordmark} aria-label={ui.homeLabel} onClick={() => closeMenu(false)}>
          <picture>
            <source srcSet={logo.avif} type="image/avif" />
            <source srcSet={logo.webp} type="image/webp" />
            <img src={logo.webp} alt="" width={logo.crop.width} height={logo.crop.height} />
          </picture>
        </Link>
        {/* Seletor de idioma à esquerda de Reservar (11/12/2026); abaixo de 640px ele vive no menu (SiteMenu). */}
        <div className={styles.actions}>
          <LanguageMenu className={styles.language} />
          <ReserveLink className={styles.reserve} source="header" fill="invert">{copy.reserve}</ReserveLink>
        </div>
      </div>
    </header>
  );
}
