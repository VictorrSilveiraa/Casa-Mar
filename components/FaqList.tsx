"use client";

import { useRef, type CSSProperties, type MouseEvent } from "react";
import { useI18n } from "./I18nProvider";
import { trackEvent } from "@/lib/analytics";
import styles from "./FaqList.module.css";

const ArrowIcon = () => <svg viewBox="0 0 24 24"><path d="M12 5v14M6.5 13.5 12 19l5.5-5.5" /></svg>;

/**
 * Native <details> (answers readable without JavaScript). Each question arrives on its own beat: the text rises
 * while its hairline draws from the left (data-reveal "fade" + "rule"). The round arrow points down while closed and
 * turns up when open; on hover the whole row fills the circle (data-fill-host, docs/REGRAS-INTERACAO.md §3.1).
 * name="faq" makes the list an exclusive accordion (10/12/2026, owner): opening a question closes the open one, natively.
 *
 * Stable height (10/12/2026, owner): opening an answer must not push the rest of the page. An invisible twin of the
 * list (every question row + the tallest answer, all answers stacked in one grid cell) sits under the
 * real list, so the block is always as tall as "list + longest answer" and answers open inside that reserved space.
 * The twin is aria-hidden and inert, so it is never read, focused or found. The real list sits on top, out of flow.
 * Swapping questions: the open one folds first (300 ms, data-swap) and the chosen one opens right after, so the two
 * never share the reserved space. Without JavaScript the native exclusive accordion still works.
 */
const SWAP_MS = 300;

export function FaqList({ all = false }: { all?: boolean }) {
  const faq = useI18n().copy.faq;
  const items = all ? faq.items : faq.items.filter((item) => item.home);
  const pending = useRef(false);

  const onRowClick = (event: MouseEvent<HTMLElement>) => {
    const chosen = event.currentTarget.parentElement as HTMLDetailsElement;
    const list = chosen.parentElement;
    if (pending.current) { event.preventDefault(); return; }
    if (chosen.open || !list) return;
    const other = list.querySelector<HTMLDetailsElement>("details[open]");
    if (!other) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    other.dataset.swap = "";
    other.open = false;
    pending.current = true;
    window.setTimeout(() => { chosen.open = true; delete other.dataset.swap; pending.current = false; }, reduce ? 0 : SWAP_MS);
  };
  return (
    <div className={styles.stack}>
      <div className={`${styles.list} ${styles.live}`} data-quiet>
        {items.map((item, index) => (
          <details
            key={item.question}
            name="faq"
            className={styles.item}
            data-reveal="rule"
            style={{ "--reveal-delay": `${140 + index * 90}ms` } as CSSProperties}
            onToggle={(event) => { if (event.currentTarget.open) trackEvent("faq_open", { index: index + 1 }); }}
          >
            <summary className={styles.row} data-fill-host onClick={onRowClick}>
              <span data-reveal="fade" style={{ "--reveal-delay": `${80 + index * 90}ms` } as CSSProperties} className={styles.question}>{item.question}</span>
              <span aria-hidden="true" className={styles.icon} data-fill="invert"><ArrowIcon /></span>
            </summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </div>

      <div className={`${styles.list} ${styles.twin}`} aria-hidden="true" inert>
        {items.map((item) => (
          <div key={item.question} className={styles.item}>
            <div className={styles.row}><span className={styles.question}>{item.question}</span><span className={styles.icon} /></div>
          </div>
        ))}
        <div className={styles.answers}>{items.map((item) => <p key={item.question} className={styles.answer}>{item.answer}</p>)}</div>
      </div>
    </div>
  );
}
