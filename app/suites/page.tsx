import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { content } from "@/lib/content";
import { imageSrcSet, imageUrl, type ImageKey } from "@/lib/images";
import { siteConfig } from "@/lib/site.config";
import { AmenityIcon, type AmenityIconName } from "@/components/AmenityIcon";
import { CountUp } from "@/components/CountUp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ReserveLink } from "@/components/ReserveLink";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";
import { SuitesGallery } from "@/components/SuitesGallery";
import styles from "./page.module.css";

const copy = content.suitesPage;
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export const metadata: Metadata = {
  title: copy.metadata.title,
  description: copy.metadata.description,
  alternates: siteConfig.siteUrl ? { canonical: `${siteConfig.siteUrl}/suites` } : undefined,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: copy.metadata.title,
    description: copy.metadata.description,
    images: [{ url: imageUrl("suitesBanner", 1440, "webp"), width: 1440, height: 960, alt: "Ala das suítes da Casa Praiamar ao anoitecer" }],
  },
  twitter: { card: "summary_large_image", title: copy.metadata.title, description: copy.metadata.description, images: [imageUrl("suitesBanner", 1440, "webp")] },
};

/**
 * Suítes (03/12/2026). The six suites are identical, so the page presents one standard:
 * banner → the idea (six suites, one care) → the gallery → amenities → a photo with the house's line
 * → practical notes → the invitation. Motion uses the site's reveal primitives (app/motion.css).
 */
export default function SuitesPage() {
  preload(imageUrl("suitesBannerMobile", 1200, "avif"), { as: "image", imageSrcSet: imageSrcSet("suitesBannerMobile", "avif"), imageSizes: "100vw", type: "image/avif", media: "(max-width: 767px)", fetchPriority: "high" });
  preload(imageUrl("suitesBanner", 2880, "avif"), { as: "image", imageSrcSet: imageSrcSet("suitesBanner", "avif"), imageSizes: "100vw", type: "image/avif", media: "(min-width: 768px)", fetchPriority: "high" });

  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo">
      <Hero image="suitesBanner" mobileImage="suitesBannerMobile" eyebrow={null} titleLines={copy.hero.titleLines} scroll={{ label: copy.hero.scroll, href: "#apresentacao" }} variant="banner" />

      {/* 1 · The idea: text on the left, a tall detail photo on the right */}
      <section id="apresentacao" className={`${styles.section} ${styles.intro}`} aria-labelledby="intro-title">
        <div className={`${styles.container} ${styles.introGrid}`}>
          <div className={styles.introCopy}>
            <SectionHeading id="intro-title" title={copy.intro.title} />
            <div className={styles.paragraphs} data-reveal="fade" style={delay(200)}>{copy.intro.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
            {/* One continuous hairline draws across both facts; the numbers count up from zero as they appear. */}
            <dl className={styles.facts} data-reveal="rule" style={delay(280)}>
              {copy.intro.facts.map((fact, index) => (
                <div key={fact.label} className={styles.fact} data-reveal="fade" style={delay(420 + index * 160)}>
                  <dt>{fact.label}</dt>
                  <dd><CountUp value={fact.value} /></dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles.introImage} data-reveal="image" style={delay(120)}>
            <ResponsiveImage image={copy.intro.image as ImageKey} sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
        </div>
      </section>

      {/* 2 · The gallery: large photos on one line */}
      <SuitesGallery />

      {/* 3 · Amenities: one icon and one name each, on hairlines */}
      <section id="comodidades" className={`${styles.section} ${styles.amenities}`} aria-labelledby="amenities-title">
        <div className={`${styles.container} ${styles.amenitiesGrid}`}>
          <div className={styles.amenitiesHeading}>
            <SectionHeading id="amenities-title" title={copy.amenities.title} />
            <p className={styles.amenitiesDescription} data-reveal="fade" style={delay(200)}>{copy.amenities.description}</p>
          </div>
          <ul className={styles.amenityList}>
            {copy.amenities.items.map((item, index) => (
              <li key={item.label} className={styles.amenity} data-reveal="rule" style={delay(120 + index * 70)}>
                <AmenityIcon name={item.icon as AmenityIconName} className={styles.amenityIcon} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 · One photo, one line */}
      <section className={styles.statement} aria-labelledby="statement-title">
        <div className={styles.statementImage} data-reveal="window"><ResponsiveImage image={copy.statement.image as ImageKey} sizes="(max-width: 767px) 240vw, 100vw" /></div>
        <div className={styles.statementScrim} aria-hidden="true" />
        <h2 id="statement-title" className={styles.statementTitle} data-reveal="lines" style={delay(200)}>{copy.statement.title}</h2>
      </section>

      {/* 5 · Practical notes */}
      {/* Four numbered notes side by side under one hairline (2 × 2 on tablets, a list on phones). */}
      <section id="estadia" className={`${styles.section} ${styles.stay}`} aria-labelledby="stay-title">
        <div className={styles.container}>
          <SectionHeading id="stay-title" title={copy.stay.title} className={styles.stayHeading} />
          <dl className={styles.stayList} data-reveal="rule" style={delay(160)}>
            {copy.stay.items.map((item, index) => (
              <div key={item.term} className={styles.stayItem} data-reveal="fade" style={delay(280 + index * 120)}>
                <dt><span className={styles.stayIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item.term}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6 · Invitation */}
      <section className={`${styles.section} ${styles.final}`} aria-labelledby="final-title">
        <div className={styles.finalCopy}>
          <p className={styles.finalEyebrow} data-reveal="fade">{copy.final.eyebrow}</p>
          <h2 id="final-title" data-reveal="lines" style={delay(80)}>{copy.final.title}</h2>
          <div data-reveal="fade" style={delay(300)}>
            <p>{copy.final.text}</p>
            <div className={styles.finalActions}>
              <ReserveLink className={styles.primary} source="suites" fill>{copy.final.action}</ReserveLink>
              <Link className={styles.back} href="/" data-underline data-nudge="next">{copy.final.back}<span aria-hidden="true" data-icon>→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
