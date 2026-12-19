import type { CSSProperties } from "react";
import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { localeMeta } from "@/lib/i18n/config";
import { localizeHref } from "@/lib/i18n/routes";
import { instagram, phoneFor, reservationFor } from "@/lib/contact";
import { siteConfig } from "@/lib/site.config";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { StructuredData } from "./StructuredData";
import styles from "./LegalDocument.module.css";

type Item = string | { readonly term: string; readonly text: string };
type Block = string | { readonly items: readonly Item[] };
type Section = { readonly id: string; readonly title: string; readonly body: readonly Block[] };

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
const number = (index: number) => String(index + 1).padStart(2, "0");

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <path d="M4 12h15M14 7l5 5-5 5" />
    </svg>
  );
}

function TocList({ sections }: { sections: readonly Section[] }) {
  return (
    <ol className={styles.tocList} data-quiet>
      {sections.map((section, index) => (
        <li key={section.id}>
          <a href={`#${section.id}`} data-underline>
            <span className={styles.tocNumber} aria-hidden="true">{number(index)}</span>
            <span>{section.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Política de Privacidade e Termos de Uso (19/12/2026, pedido do proprietário). Uma composição para os dois documentos:
 * título, frase e data no alto; índice fixo à esquerda (no celular, uma gaveta "Nesta página"); resumo em areia; seções
 * numeradas; os dados de identificação e contato (lib/site.config.ts) nas seções "controlador" e "contato"; e o link para o
 * outro documento no fim. Textos em lib/legal.ts e traduções. Movimento só pelas primitivas de app/motion.css.
 */
export async function LegalDocument({ page }: { page: "privacy" | "terms" }) {
  const { locale, content } = await getI18n();
  const doc = page === "privacy" ? content.privacyPage : content.termsPage;
  const labels = content.legal.identity;
  const sections = doc.sections as readonly Section[];
  const phone = phoneFor(locale);
  const whatsapp = reservationFor(locale, content.ui.whatsappMessage);
  const country = content.contactPage.details.country;
  const { updatedAt, document, email } = siteConfig.legal as { updatedAt: string; document: string; email: string };
  const updated = new Intl.DateTimeFormat(localeMeta[locale].intl, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${updatedAt}T12:00:00Z`));
  const address = <>{siteConfig.address.street}<br />{siteConfig.address.locality}{country ? `, ${country}` : ""}</>;

  const identity = {
    controlador: [
      { label: labels.name, value: siteConfig.name },
      ...(document ? [{ label: labels.document, value: document }] : []),
      { label: labels.address, value: address },
    ],
    contato: [
      {
        label: labels.phone,
        value: <>
          <a href={phone.href} data-underline="static">{phone.display}</a>
          {whatsapp.external ? <><br /><a href={whatsapp.href} target="_blank" rel="noopener noreferrer" data-underline="static">{labels.whatsapp}</a></> : null}
        </>,
      },
      ...(email ? [{ label: labels.email, value: <a href={`mailto:${email}`} data-underline="static">{email}</a> }] : []),
      ...(instagram ? [{ label: labels.instagram, value: <a href={instagram.href} target="_blank" rel="noopener noreferrer" data-underline="static">{instagram.handle}</a> }] : []),
      { label: labels.address, value: address },
    ],
  } as const;

  return <>
    <a className="skip-link" href="#conteudo">{content.ui.skipLink}</a>
    <Header solid />
    <main id="conteudo" className={styles.page}>
      <article className={styles.layout} aria-labelledby="legal-title">
        <header className={styles.intro}>
          <p className={styles.overline} data-reveal="fade">{content.legal.overline}</p>
          <h1 id="legal-title" className={styles.title} data-reveal="lines">{doc.title}</h1>
          <p className={styles.lead} data-reveal="fade" style={delay(220)}>{doc.lead}</p>
          <p className={styles.updated} data-reveal="fade" style={delay(320)}>
            {content.legal.updated}: <time dateTime={updatedAt}>{updated}</time>
          </p>
        </header>

        <aside className={styles.aside}>
          <nav className={styles.toc} aria-label={content.legal.toc}>
            <p className={styles.tocLabel} aria-hidden="true">{content.legal.toc}</p>
            <TocList sections={sections} />
          </nav>
        </aside>

        <div className={styles.body}>
          <nav className={styles.tocMobile} aria-label={content.legal.toc}>
            <details>
              <summary>
                <span>{content.legal.toc}</span>
                <span className={styles.mark} aria-hidden="true" />
              </summary>
              <TocList sections={sections} />
            </details>
          </nav>

          <section className={styles.summary} aria-labelledby="legal-summary" data-reveal="fade" style={delay(380)}>
            <h2 id="legal-summary" className={styles.summaryTitle}>{content.legal.summary}</h2>
            <ul>
              {doc.summary.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </section>

          {sections.map((section, index) => {
            const details = section.id === "controlador" || section.id === "contato" ? identity[section.id] : null;
            return (
              <section key={section.id} id={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`} className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>{number(index)}</span>
                  <span>{section.title}</span>
                </h2>
                {section.body.map((block, blockIndex) => typeof block === "string"
                  ? <p key={blockIndex} className={styles.paragraph}>{block}</p>
                  : (
                    <ul key={blockIndex} className={styles.list}>
                      {block.items.map((item) => typeof item === "string"
                        ? <li key={item}>{item}</li>
                        : <li key={item.term}><span className={styles.term}>{item.term}</span> {item.text}</li>)}
                    </ul>
                  ))}
                {details ? (
                  <dl className={styles.identity} aria-label={labels.label}>
                    {details.map((detail) => (
                      <div key={detail.label}>
                        <dt>{detail.label}</dt>
                        <dd>{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </section>
            );
          })}

          <nav className={styles.related} aria-label={content.legal.related}>
            <p className={styles.relatedLabel}>{content.legal.related}</p>
            <Link className={styles.relatedLink} href={localizeHref(locale, doc.related.href)} data-underline data-nudge="next">
              <span>{doc.related.label}</span>
              <span className={styles.relatedArrow} data-icon><Arrow /></span>
            </Link>
          </nav>
        </div>
      </article>
    </main>
    <Footer />
    <StructuredData page={page} />
  </>;
}
