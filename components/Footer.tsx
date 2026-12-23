"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { brandAssets } from "@/lib/brand";
import { routeLinks } from "@/lib/location";
import { instagram, phoneFor } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
import { fill } from "@/lib/i18n/format";
import { siteConfig } from "@/lib/site.config";
import { HomeLink } from "./HomeLink";
import { useI18n, useLocalizedHref } from "./I18nProvider";
import { LocationGlyph } from "./LocationIcons";
import { ReserveLink } from "./ReserveLink";
import styles from "./Footer.module.css";

const symbol = brandAssets.footer.symbol;
const STACK_QUERY = "(max-width: 900px)";
const developer = siteConfig.developer as { name: string; logo: string; logoWidth: number; logoHeight: number; whatsappNumber: string; message: string };
/** "Desenvolvido por Køben" opens the developer’s WhatsApp with the message already written (site.config.ts). */
const developerHref = developer.whatsappNumber
  ? `https://wa.me/${developer.whatsappNumber}?text=${encodeURIComponent(developer.message)}`
  : "";
/** The year never changes while the page is open, so nothing to subscribe to. */
const noSubscription = () => () => {};
const currentYear = () => new Date().getFullYear();

/** Køben lockup (white SVG, 2.6 kB): a plain <img>, since next/image adds nothing to a small vector file. */
function DeveloperLogo() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={styles.creditLogo} src={developer.logo} alt={developer.name} width={developer.logoWidth} height={developer.logoHeight} loading="lazy" decoding="async" />;
}

/**
 * Rodapé (08/12/2026). Três comportamentos, todos ligados aqui:
 * 1. Gavetas: no celular os grupos fecham (um aberto por vez); na tela larga ficam abertos e sem clique.
 * 2. Revelação por baixo: quando o rodapé cabe na tela, ele fica preso ao pé da janela, atrás do <main>,
 *    e a página sobe descobrindo-o (body[data-footer-under]). --reveal (0 → 1) guia a profundidade.
 * 3. Entrada: na primeira vez que o rodapé aparece, os blocos sobem em sequência e as letras de PRAIAMAR nascem da base.
 * Abaixo de PRAIAMAR, a barra legal (19/12/2026): direitos (ano automático), Política de privacidade e Termos de uso, crédito Køben.
 */
export function Footer() {
  const { locale, year: renderedYear, copy: { footer: copy } } = useI18n();
  // Copyright year: the server renders the year of the build; the browser moves it to the current year after hydration.
  const year = useSyncExternalStore(noSubscription, currentYear, () => renderedYear);
  const href = useLocalizedHref();
  const phoneLink = phoneFor(locale);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const body = document.body;
    const main = footer.previousElementSibling instanceof HTMLElement && footer.previousElementSibling.tagName === "MAIN"
      ? footer.previousElementSibling
      : null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // 1. Gavetas
    const drawers = Array.from(footer.querySelectorAll<HTMLDetailsElement>("details[data-drawer]"));
    const stack = window.matchMedia(STACK_QUERY);
    const syncDrawers = () => {
      drawers.forEach((drawer) => {
        const summary = drawer.querySelector("summary");
        if (stack.matches) {
          drawer.setAttribute("name", "footer-drawer");
          drawer.open = false;
          summary?.removeAttribute("tabindex");
        } else {
          drawer.removeAttribute("name");
          drawer.open = true;
          summary?.setAttribute("tabindex", "-1");
        }
      });
    };
    syncDrawers();
    stack.addEventListener("change", syncDrawers);
    const keepOpen = (event: Event) => { if (!stack.matches) event.preventDefault(); };
    drawers.forEach((drawer) => drawer.querySelector("summary")?.addEventListener("click", keepOpen));

    // 2. Revelação por baixo (só se o rodapé inteiro cabe na janela; senão segue o fluxo normal)
    let under = false;
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!main) return;
      const height = footer.offsetHeight;
      const distance = window.innerHeight - main.getBoundingClientRect().bottom;
      const progress = Math.min(1, Math.max(0, distance / height));
      footer.style.setProperty("--reveal", progress.toFixed(3));
      if (progress > 0.3 && footer.dataset.visible !== "true") footer.dataset.visible = "true";
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const syncUnder = () => {
      const fits = Boolean(main) && footer.offsetHeight <= window.innerHeight;
      if (fits !== under) {
        under = fits;
        footer.dataset.under = fits ? "on" : "off";
        if (fits) body.dataset.footerUnder = "on";
        else delete body.dataset.footerUnder;
      }
      onScroll();
    };
    syncUnder();
    const resize = new ResizeObserver(syncUnder);
    resize.observe(footer);
    window.addEventListener("resize", syncUnder);
    window.addEventListener("scroll", onScroll, { passive: true });

    // 3. Entrada (o fluxo normal, sem revelação por baixo, também a dispara)
    let observer: IntersectionObserver | undefined;
    if (!reduce.matches) {
      footer.dataset.motion = "ready";
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          if (!under) footer.dataset.visible = "true";
          if (footer.dataset.visible === "true") observer?.disconnect();
        },
        { threshold: [0.15, 0.4] },
      );
      observer.observe(footer);
    }

    return () => {
      stack.removeEventListener("change", syncDrawers);
      drawers.forEach((drawer) => drawer.querySelector("summary")?.removeEventListener("click", keepOpen));
      resize.disconnect();
      window.removeEventListener("resize", syncUnder);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      delete body.dataset.footerUnder;
    };
  }, []);

  return (
    <footer id="rodape" className={styles.footer} ref={footerRef}>
      <div className={styles.stage}>
        <div className={styles.inner}>
          <div className={styles.identity} data-footer-item style={{ "--i": 0 } as React.CSSProperties}>
            <HomeLink className={styles.symbol} label={copy.symbolLabel}>
              <picture>
                <source srcSet={symbol.avif} type="image/avif" />
                <source srcSet={symbol.webp} type="image/webp" />
                <img src={symbol.webp} alt="" width={symbol.crop.width} height={symbol.crop.height} loading="lazy" decoding="async" />
              </picture>
            </HomeLink>
            <p className={styles.statement}>{copy.statement}</p>
          </div>

          <nav className={styles.groups} aria-label={copy.navLabel}>
            {copy.groups.map((group, index) => (
              <details key={group.id} className={styles.group} data-drawer data-footer-item style={{ "--i": index + 1 } as React.CSSProperties} open>
                <summary className={styles.summary}>
                  <span>{group.label}</span>
                  <span className={styles.mark} aria-hidden="true" />
                </summary>
                <ul className={styles.list} data-quiet>
                  {group.links.map((item) => (
                    <li key={item.href}><Link href={href(item.href)} data-underline>{item.label}</Link></li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>

          <details className={`${styles.group} ${styles.contact}`} data-drawer data-footer-item style={{ "--i": 3 } as React.CSSProperties} open>
            <summary className={styles.summary}>
              <span>{copy.contact.label}</span>
              <span className={styles.mark} aria-hidden="true" />
            </summary>
            <div className={styles.contactBody}>
              <p className={styles.place}>
                {copy.contact.place.map((line) => <span key={line}>{line}</span>)}
              </p>
              <ul className={styles.list} data-quiet>
                <li><a href={phoneLink.href} data-underline onClick={() => trackEvent("phone_click", { source: "footer" })}>{phoneLink.display}</a></li>
                <li>
                  <a href={routeLinks.googleMaps} target="_blank" rel="noopener noreferrer" data-underline data-nudge="diagonal" onClick={() => trackEvent("route_click", { app: "google_maps", source: "footer" })}>
                    {copy.contact.directions}
                    <span className={styles.arrow} data-icon><LocationGlyph name="arrow" /></span>
                  </a>
                </li>
                {instagram && (
                  <li>
                    <a href={instagram.href} target="_blank" rel="noopener noreferrer" data-underline data-nudge="diagonal">
                      {copy.contact.instagram}
                      <span className={styles.arrow} data-icon><LocationGlyph name="arrow" /></span>
                    </a>
                  </li>
                )}
              </ul>
              <ReserveLink className={styles.action} source="footer" fill="invert">
                {copy.contact.action}
              </ReserveLink>
            </div>
          </details>
        </div>

        <div className={styles.wordmarkFrame} aria-hidden="true">
          <p className={styles.wordmark}>
            <span className={styles.letters}>
              {Array.from(copy.wordmark).map((letter, index) => (
                <span key={index} className={styles.letter} style={{ "--i": index } as React.CSSProperties}>{letter}</span>
              ))}
            </span>
          </p>
        </div>

        <div className={styles.legal} data-footer-item style={{ "--i": 4 } as React.CSSProperties}>
          <p className={styles.rights}>{fill(copy.legal.rights, { year })}</p>
          <nav className={styles.legalLinks} aria-label={copy.legal.label}>
            <ul data-quiet>
              {copy.legal.links.map((item) => (
                <li key={item.href}><Link href={href(item.href)} data-underline>{item.label}</Link></li>
              ))}
            </ul>
          </nav>
          <p className={styles.credit}>
            {developerHref
              ? (
                <a className={styles.creditLink} href={developerHref} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("developer_click", { source: "footer" })}>
                  <span>{copy.legal.credit}</span>
                  <DeveloperLogo />
                </a>
              )
              : <><span>{copy.legal.credit}</span><DeveloperLogo /></>}
          </p>
        </div>
      </div>
      <div className={styles.shade} aria-hidden="true" />
    </footer>
  );
}
