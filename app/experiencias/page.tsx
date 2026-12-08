import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { content } from "@/lib/content";
import { imageSrcSet, imageUrl, type ImageKey } from "@/lib/images";
import { siteConfig } from "@/lib/site.config";
import { CountUp } from "@/components/CountUp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ReserveLink } from "@/components/ReserveLink";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";
import styles from "./page.module.css";

const copy = content.experiencesPage;
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export const metadata: Metadata = {
  title: copy.metadata.title,
  description: copy.metadata.description,
  alternates: siteConfig.siteUrl ? { canonical: `${siteConfig.siteUrl}/experiencias` } : undefined,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: copy.metadata.title,
    description: copy.metadata.description,
    images: [{ url: imageUrl("rooftop3", 1440, "webp"), width: 1440, height: 960, alt: "Rooftop da Casa Praiamar ao pôr do sol, com kites sobre o mar" }],
  },
  twitter: { card: "summary_large_image", title: copy.metadata.title, description: copy.metadata.description, images: [imageUrl("rooftop3", 1440, "webp")] },
};

/** The overline of each part: a label, then a hairline drawn from the left. */
function Overline({ children, className = "" }: { children: string; className?: string }) {
  return <p className={`${styles.overline} ${className}`} data-reveal="rule">{children}</p>;
}

/**
 * Experiências (08/12/2026). What it is like to stay, told through the real spaces of the house:
 * banner → the idea (centred, one line and two short paragraphs) → a day in the house (four moments, each with its photo)
 * → at the table (the gourmet kitchen and the included cook; text beside two photos) → together (six equal suites, 24 guests,
 * the team; olive ground, then one wide photo) → the invitation.
 * Motion uses the site's reveal primitives (app/motion.css); hover and press states the interaction primitives (app/interaction.css).
 */
export default function ExperiencesPage() {
  preload(imageUrl("rooftop2", 1600, "avif"), { as: "image", imageSrcSet: imageSrcSet("rooftop2", "avif"), imageSizes: "100vw", type: "image/avif", media: "(max-width: 767px)", fetchPriority: "high" });
  preload(imageUrl("rooftop3", 3200, "avif"), { as: "image", imageSrcSet: imageSrcSet("rooftop3", "avif"), imageSizes: "100vw", type: "image/avif", media: "(min-width: 768px)", fetchPriority: "high" });

  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo">
      <Hero image="rooftop3" mobileImage="rooftop2" eyebrow={null} titleLines={copy.hero.titleLines} scroll={{ label: copy.hero.scroll, href: "#apresentacao" }} variant="banner" />

      {/* 1 · The idea: one centred line and two short paragraphs */}
      <section id="apresentacao" className={`${styles.section} ${styles.intro}`} aria-labelledby="intro-title">
        <div className={styles.introCopy}>
          <Overline className={styles.overlineCentred}>{copy.intro.label}</Overline>
          <h2 id="intro-title" className={styles.introTitle} data-reveal="lines" style={delay(120)}>{copy.intro.title}</h2>
          <div className={styles.introParagraphs} data-reveal="fade" style={delay(320)}>{copy.intro.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
        </div>
      </section>

      {/* 2 · A day in the house: four moments on a two-column grid, the second column set lower */}
      <section id="um-dia" className={`${styles.section} ${styles.day}`} aria-labelledby="day-title">
        <div className={styles.container}>
          <div className={styles.dayHeading}>
            <SectionHeading id="day-title" title={copy.day.title} />
            <p className={styles.dayDescription} data-reveal="fade" style={delay(200)}>{copy.day.description}</p>
          </div>
          <ol className={styles.moments}>
            {copy.day.moments.map((moment, index) => (
              <li key={moment.time} className={styles.moment}>
                <div className={styles.momentImage} data-reveal="image" style={delay(index % 2 ? 140 : 60)}>
                  <ResponsiveImage image={moment.image as ImageKey} sizes="(max-width: 900px) 100vw, 46vw" />
                </div>
                <p className={styles.momentTime} data-reveal="rule" style={delay(200)}>
                  <span className={styles.momentIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span>{moment.time}</span>
                </p>
                <h3 className={styles.momentTitle} data-reveal="fade" style={delay(280)}>{moment.title}</h3>
                <p className={styles.momentText} data-reveal="fade" style={delay(360)}>{moment.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3 · At the table: the text (sticky on desktop) beside two landscape photos */}
      <section id="a-mesa" className={`${styles.section} ${styles.table}`} aria-labelledby="table-title">
        <div className={`${styles.container} ${styles.tableGrid}`}>
          <div className={styles.tableText}>
            <Overline>{copy.table.label}</Overline>
            <h2 id="table-title" className={styles.title} data-reveal="lines" style={delay(120)}>{copy.table.title}</h2>
            <div className={styles.paragraphs} data-reveal="fade" style={delay(300)}>{copy.table.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
            <ul className={styles.details} aria-label={`Destaques: ${copy.table.label}`}>
              {copy.table.details.map((detail, position) => <li key={detail} data-reveal="fade" style={delay(360 + position * 110)}>{detail}</li>)}
            </ul>
            <p className={styles.note} data-reveal="fade" style={delay(720)}>{copy.table.note}</p>
          </div>
          <div className={styles.figures}>
            {copy.table.images.map((image, index) => (
              <div key={image} className={styles.figure} data-reveal="image" style={delay(80 + index * 40)}>
                <ResponsiveImage image={image as ImageKey} sizes="(max-width: 900px) 100vw, 52vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · Together: olive ground, the text beside the two numbers, then one wide photo */}
      <section id="estar-juntos" className={`${styles.section} ${styles.together}`} aria-labelledby="together-title">
        <div className={styles.container}>
          <Overline>{copy.together.label}</Overline>
          <div className={styles.togetherGrid}>
            <h2 id="together-title" className={styles.title} data-reveal="lines" style={delay(120)}>{copy.together.title}</h2>
            <div>
              <div className={styles.paragraphs} data-reveal="fade" style={delay(260)}>{copy.together.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
              {/* One continuous hairline draws across both facts; the numbers count up from zero as they appear. */}
              <dl className={styles.facts} data-reveal="rule" style={delay(340)}>
                {copy.together.facts.map((fact, index) => (
                  <div key={fact.label} className={styles.fact} data-reveal="fade" style={delay(460 + index * 160)}>
                    <dt>{fact.label}</dt>
                    <dd><CountUp value={fact.value} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className={styles.togetherImage} data-reveal="window">
            <ResponsiveImage image={copy.together.image as ImageKey} sizes="(max-width: 900px) 100vw, 1360px" />
          </div>
        </div>
      </section>

      {/* 5 · Invitation */}
      <section className={`${styles.section} ${styles.final}`} aria-labelledby="final-title">
        <div className={styles.finalCopy}>
          <h2 id="final-title" data-reveal="lines" style={delay(80)}>{copy.final.title}</h2>
          <div data-reveal="fade" style={delay(300)}>
            <div className={styles.finalActions}>
              <ReserveLink className={styles.primary} source="experiencias" fill>{copy.final.action}</ReserveLink>
              <Link className={styles.secondary} href="/ambientes" data-fill>{copy.final.environments}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
