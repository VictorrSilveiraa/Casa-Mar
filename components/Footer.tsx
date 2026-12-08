"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { content } from "@/lib/content";
import { ReserveLink } from "./ReserveLink";
import styles from "./Footer.module.css";

const copy = content.footer;
const STACK_QUERY = "(max-width: 900px)";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    // Desktop: todos os grupos abertos e sem gaveta. Celular: gavetas fechadas, uma por vez.
    const drawers = Array.from(footer.querySelectorAll<HTMLDetailsElement>("details[data-drawer]"));
    const stack = window.matchMedia(STACK_QUERY);
    const syncDrawers = () => {
      drawers.forEach((drawer) => {
        const summary = drawer.querySelector("summary");
        if (stack.matches) {
          drawer.setAttribute("name", "footer-drawer");
          drawer.open = false;
          summary?.removeAttribute("tabindex");
          summary?.removeAttribute("aria-hidden");
        } else {
          drawer.removeAttribute("name");
          drawer.open = true;
          summary?.setAttribute("tabindex", "-1");
        }
      });
    };
    syncDrawers();
    stack.addEventListener("change", syncDrawers);
    // Em tela larga a gaveta não fecha: o clique no título é ignorado.
    const keepOpen = (event: Event) => { if (!stack.matches) event.preventDefault(); };
    drawers.forEach((drawer) => drawer.querySelector("summary")?.addEventListener("click", keepOpen));

    let observer: IntersectionObserver | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      footer.dataset.motion = "ready";
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          footer.dataset.visible = "true";
          observer?.disconnect();
        },
        { threshold: 0.08 },
      );
      observer.observe(footer);
    }

    return () => {
      stack.removeEventListener("change", syncDrawers);
      drawers.forEach((drawer) => drawer.querySelector("summary")?.removeEventListener("click", keepOpen));
      observer?.disconnect();
    };
  }, []);

  return (
    <footer id="rodape" className={styles.footer} ref={footerRef}>
      <div className={styles.inner}>
        <div className={styles.info} data-footer-info>
          <div className={styles.identity}>
            <Link className={styles.brand} href="/#topo">{copy.brand}</Link>
            <p className={styles.statement}>{copy.statement}</p>
          </div>

          <nav className={styles.groups} aria-label="Navegação do rodapé">
            {copy.groups.map((group) => (
              <details key={group.id} className={styles.group} data-drawer open>
                <summary className={styles.summary}>
                  <span>{group.label}</span>
                  <span className={styles.mark} aria-hidden="true" />
                </summary>
                <ul className={styles.list} data-quiet>
                  {group.links.map((item) => (
                    <li key={item.href}><Link href={item.href} data-underline>{item.label}</Link></li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>

          <details className={`${styles.group} ${styles.contact}`} data-drawer open>
            <summary className={styles.summary}>
              <span>{copy.contact.label}</span>
              <span className={styles.mark} aria-hidden="true" />
            </summary>
            <div className={styles.contactBody}>
              <p className={styles.location}>{copy.contact.location}</p>
              <ReserveLink className={styles.action} source="footer" fill="invert">
                {copy.contact.action}
              </ReserveLink>
            </div>
          </details>
        </div>

        <div className={styles.base} data-footer-base>
          <p>{copy.base.place}</p>
          <Link href="/#topo" data-underline>
            {copy.base.top}
          </Link>
        </div>
      </div>

      <div className={styles.wordmarkFrame}>
        <Link className={styles.wordmark} href="/#topo" aria-label="Casa Praiamar — voltar ao início" data-footer-wordmark>
          {copy.wordmark}
        </Link>
      </div>
    </footer>
  );
}
