import type { CSSProperties } from "react";
import { getContent } from "@/lib/i18n/server";
import { FaqGallery } from "./FaqGallery";
import { FaqList } from "./FaqList";
import { ReserveLink } from "./ReserveLink";
import { SectionHeading } from "./SectionHeading";
import styles from "./FaqSection.module.css";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/**
 * Perguntas frequentes (09/12/2026), shared by the home and /contato: title and action on top; photos and the quote on the
 * left, the questions on the right. On the phone: title, photos, quote, questions, action. `source` names the page for trackEvent. `all`: /contato shows every question; the home only those with home: true (15/12/2026).
 */
export async function FaqSection({ id = "informacoes", source = "faq", all = false }: { id?: string; source?: string; all?: boolean }) {
  const content = await getContent();
  const titleId = `${id}-title`;
  return (
    <section id={id} className={styles.section} aria-labelledby={titleId}>
      <div className={styles.grid}>
        <SectionHeading id={titleId} title={content.faq.title} className={styles.heading} />
        <div className={styles.action} data-reveal="fade" style={delay(240)}><ReserveLink className={styles.link} source={source} fill>{content.faq.action}</ReserveLink></div>
        <div className={styles.visual}>
          <FaqGallery />
          <p className={styles.quote} data-reveal="fade" style={delay(420)}>{content.faq.quote}</p>
        </div>
        <div className={styles.list}><FaqList all={all} /></div>
      </div>
    </section>
  );
}
