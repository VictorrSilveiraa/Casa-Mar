import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { content as source } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/i18n/metadata";
import { googleProfile, instagram, phoneFor, reservationFor } from "@/lib/contact";
import { type ImageKey } from "@/lib/images";
import { routeLinks } from "@/lib/location";
import { siteConfig } from "@/lib/site.config";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocationGlyph } from "@/components/LocationIcons";
import { LocationSection } from "@/components/LocationSection";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { StructuredData } from "@/components/StructuredData";
import styles from "./page.module.css";

/** Same photo in every language (a structural key of lib/content.ts). */
const image = source.contactPage.image as ImageKey;
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export async function generateMetadata(): Promise<Metadata> {
  const { locale, content } = await getI18n();
  const { metadata } = content.contactPage;
  return pageMetadata(locale, "contact", { title: metadata.title, description: metadata.description, imageAlt: metadata.imageAlt });
}

/** An outbound link with the diagonal arrow that moves on hover (docs/REGRAS-INTERACAO.md: data-nudge="diagonal"). */
function OutLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" data-underline data-nudge="diagonal">
      {children}
      <span className={styles.arrow} data-icon><LocationGlyph name="arrow" /></span>
    </a>
  );
}

/**
 * Contato (10/12/2026, pedido do proprietário). Composição do alto, a partir da referência enviada: título e frase à esquerda,
 * os contatos em uma grade de quatro à direita, a foto abaixo deles e, embaixo à esquerda, os links Google e Instagram.
 * Depois o mapa (LocationSection) e as perguntas frequentes (FaqSection). Sem banner de foto: o cabeçalho já começa claro.
 * Movimento só pelas primitivas de app/motion.css; hover e foco pelas de app/interaction.css.
 */
export default async function ContactPage() {
  const { locale, content } = await getI18n();
  const copy = content.contactPage;
  const phoneLink = phoneFor(locale);
  const reservationLink = reservationFor(locale, content.ui.whatsappMessage);
  const details = [
    {
      label: copy.details.phone,
      value: <>
        <a href={phoneLink.href} data-underline>{phoneLink.display}</a>
        {reservationLink.external ? <span className={styles.routes}><OutLink href={reservationLink.href}>{copy.details.whatsapp}</OutLink></span> : null}
      </>,
    },
    ...(instagram ? [{ label: copy.details.instagram, value: <a href={instagram.href} target="_blank" rel="noopener noreferrer" data-underline>{instagram.handle}</a> }] : []),
    { label: copy.details.address, value: <><span>{siteConfig.address.street}</span><span>{siteConfig.address.locality}{copy.details.country ? `, ${copy.details.country}` : ""}</span></> },
    {
      label: copy.details.directions,
      value: <span className={styles.routes}><OutLink href={routeLinks.googleMaps}>{copy.details.googleMaps}</OutLink><OutLink href={routeLinks.waze}>{copy.details.waze}</OutLink></span>,
    },
  ];

  return <>
    <a className="skip-link" href="#conteudo">{content.ui.skipLink}</a>
    <Header solid />
    <main id="conteudo">
      <section id="contato" className={styles.contact} aria-labelledby="contact-title">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h1 id="contact-title" className={styles.title} data-reveal="lines">{copy.title}</h1>
            <p className={styles.lead} data-reveal="fade" style={delay(260)}>{copy.lead}</p>
          </div>

          <dl className={styles.details} aria-label={copy.details.label}>
            {details.map((item, index) => (
              <div key={item.label} className={styles.detail}>
                <dt data-reveal="fade" style={delay(260 + index * 110)}>{item.label}</dt>
                <dd data-reveal="fade" style={delay(320 + index * 110)}>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.photo} data-reveal="window" style={delay(220)}>
            <ResponsiveImage image={image} sizes="(max-width: 900px) 100vw, 58vw" priority />
          </div>

          <ul className={styles.social} aria-label={copy.social.label} data-reveal="fade" style={delay(520)} data-quiet>
            <li><OutLink href={googleProfile}>{copy.social.google}</OutLink></li>
            {instagram ? <li><OutLink href={instagram.href}>{copy.social.instagram}</OutLink></li> : null}
          </ul>
        </div>
      </section>

      <LocationSection />

      <FaqSection id="perguntas" source="contato" all />
    </main>
    <Footer />
    <StructuredData page="contact" />
  </>;
}
