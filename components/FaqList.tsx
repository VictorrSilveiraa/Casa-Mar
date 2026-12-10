"use client";

import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import styles from "./FaqList.module.css";

/**
 * Native <details> (answers readable without JavaScript). Each question arrives on its own beat: the text rises
 * while its hairline draws from the left (data-reveal "fade" + "rule"). The round arrow points down while closed and
 * turns up when open; on hover the whole row fills the circle (data-fill-host, docs/REGRAS-INTERACAO.md §3.1).
 * name="faq" makes the list an exclusive accordion (10/12/2026, owner): opening a question closes the open one, natively.
 */
export function FaqList() {
  return (
    <div className={styles.list} data-quiet>
      {content.faq.items.map((item, index) => (
        <details
          key={item.question}
          name="faq"
          data-reveal="rule"
          style={{ "--reveal-delay": `${140 + index * 90}ms` } as CSSProperties}
          onToggle={(event) => { if (event.currentTarget.open) trackEvent("faq_open", { index: index + 1 }); }}
        >
          <summary data-fill-host>
            <span data-reveal="fade" style={{ "--reveal-delay": `${80 + index * 90}ms` } as CSSProperties} className={styles.question}>{item.question}</span>
            <span aria-hidden="true" className={styles.icon} data-fill="invert">
              <svg viewBox="0 0 24 24"><path d="M12 5v14M6.5 13.5 12 19l5.5-5.5" /></svg>
            </span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
