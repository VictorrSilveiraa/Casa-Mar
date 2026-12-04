import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { content } from "@/lib/content";
import { imageSrcSet, imageUrl, type ImageKey } from "@/lib/images";
import { siteConfig } from "@/lib/site.config";
import { EnvironmentIndex } from "@/components/EnvironmentIndex";
import { EnvironmentsGallery } from "@/components/EnvironmentsGallery";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ReserveLink } from "@/components/ReserveLink";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";
import styles from "./page.module.css";

const copy = content.environmentsPage;
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
type Chapter = (typeof copy.chapters)[number];

export const metadata: Metadata = {
  title: copy.metadata.title,
  description: copy.metadata.description,
  alternates: siteConfig.siteUrl ? { canonical: `${siteConfig.siteUrl}/ambientes` } : undefined,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: copy.metadata.title,
    description: copy.metadata.description,
    images: [{ url: imageUrl("environmentsBanner", 1440, "webp"), width: 1440, height: 960, alt: "Rooftop da Casa Praiamar ao pôr do sol, com kites sobre o mar" }],
  },
  twitter: { card: "summary_large_image", title: copy.metadata.title, description: copy.metadata.description, images: [imageUrl("environmentsBanner", 1440, "webp")] },
};

/** The overline of each chapter: its number, a hairline drawn from the left, the space's name. */
function Overline({ index, label }: { index: number; label: string }) {
  return (
    <p className={styles.overline} data-reveal="rule">
      <span className={styles.overlineNumber}>{String(index + 1).padStart(2, "0")}</span>
      <span className={styles.overlineTotal} aria-hidden="true">/ {String(copy.chapters.length).padStart(2, "0")}</span>
      <span className={styles.overlineLabel}>{label}</span>
    </p>
  );
}

/**
 * One chapter per space. "framed": overline, a wide photo inside the margins, then the text (sticky on desktop)
 * beside two photos that scroll past it, a landscape and a smaller portrait cut toward the outer edge.
 * "bleed": the photo runs edge to edge with the title over it, then the same text and photos below.
 * Chapters alternate sides (odd: text left; even: text right) and grounds (sand on the even framed ones).
 */
function EnvironmentChapter({ chapter, index }: { chapter: Chapter; index: number }) {
  const side = index % 2 === 0 ? "left" : "right";
  const titleId = `${chapter.id}-title`;
  const [first, second] = chapter.images as readonly ImageKey[];
  const bleed = chapter.layout === "bleed";

  const body = (
    <div className={`${styles.container} ${styles.body}`}>
      <div className={styles.text}>
        {bleed ? null : <h2 id={titleId} className={styles.title} data-reveal="lines">{chapter.title}</h2>}
        <div className={styles.paragraphs} data-reveal="fade" style={delay(bleed ? 0 : 200)}>{chapter.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
        <ul className={styles.details} aria-label={`Destaques: ${chapter.label}`}>
          {chapter.details.map((detail, position) => <li key={detail} data-reveal="rule" style={delay(260 + position * 110)}>{detail}</li>)}
        </ul>
      </div>
      <div className={styles.figures}>
        <div className={styles.figureWide} data-reveal="image" style={delay(80)}><ResponsiveImage image={first} sizes="(max-width: 900px) 100vw, 52vw" /></div>
        <div className={styles.figureTall} data-reveal={side === "left" ? "image" : "image-x"} style={delay(120)}><ResponsiveImage image={second} sizes="(max-width: 900px) 72vw, 32vw" /></div>
      </div>
    </div>
  );

  if (bleed) {
    return (
      <section id={chapter.id} className={styles.chapter} data-layout="bleed" data-side={side} aria-labelledby={titleId}>
        <div className={styles.bleed}>
          <div className={styles.bleedImage} data-reveal="window"><ResponsiveImage image={chapter.cover as ImageKey} sizes="100vw" still /></div>
          <div className={styles.bleedScrim} aria-hidden="true" />
          <div className={`${styles.container} ${styles.bleedCopy}`}>
            <Overline index={index} label={chapter.label} />
            <h2 id={titleId} className={styles.title} data-reveal="lines" style={delay(160)}>{chapter.title}</h2>
          </div>
        </div>
        {body}
      </section>
    );
  }

  return (
    <section id={chapter.id} className={styles.chapter} data-layout="framed" data-side={side} data-ground={index % 2 === 1 ? "sand" : undefined} aria-labelledby={titleId}>
      <div className={styles.container}>
        <Overline index={index} label={chapter.label} />
        <div className={styles.cover} data-reveal="window"><ResponsiveImage image={chapter.cover as ImageKey} sizes="(max-width: 900px) 100vw, 1360px" /></div>
      </div>
      {body}
    </section>
  );
}

/**
 * Ambientes (04/12/2026). The shared spaces of the house, one chapter each:
 * banner → the idea and an index of the spaces → five chapters (piscina, cozinha gourmet, rooftop, deck, vista mar)
 * → the full gallery → the invitation. Motion uses the site's reveal primitives (app/motion.css); hover and
 * press states the interaction primitives (app/interaction.css).
 */
export default function EnvironmentsPage() {
  preload(imageUrl("environmentsBannerMobile", 1200, "avif"), { as: "image", imageSrcSet: imageSrcSet("environmentsBannerMobile", "avif"), imageSizes: "100vw", type: "image/avif", media: "(max-width: 767px)", fetchPriority: "high" });
  preload(imageUrl("environmentsBanner", 2880, "avif"), { as: "image", imageSrcSet: imageSrcSet("environmentsBanner", "avif"), imageSizes: "100vw", type: "image/avif", media: "(min-width: 768px)", fetchPriority: "high" });

  const index = copy.chapters.map((chapter) => ({ id: chapter.id, label: chapter.label, hint: chapter.hint, cover: chapter.cover as ImageKey }));

  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo">
      <Hero image="environmentsBanner" mobileImage="environmentsBannerMobile" eyebrow={null} titleLines={copy.hero.titleLines} scroll={{ label: copy.hero.scroll, href: "#apresentacao" }} variant="banner" />

      {/* 1 · The idea, then the index of the spaces */}
      <section id="apresentacao" className={`${styles.section} ${styles.intro}`} aria-labelledby="intro-title">
        <div className={styles.container}>
          <div className={styles.introHead}>
            <SectionHeading id="intro-title" title={copy.intro.title} className={styles.introHeading} />
            <div className={styles.paragraphs} data-reveal="fade" style={delay(200)}>{copy.intro.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
          </div>
          <div className={styles.index}><EnvironmentIndex items={index} label={copy.intro.indexLabel} /></div>
        </div>
      </section>

      {/* 2 · The spaces */}
      {copy.chapters.map((chapter, position) => <EnvironmentChapter key={chapter.id} chapter={chapter} index={position} />)}

      {/* 3 · Every photo */}
      <EnvironmentsGallery />

      {/* 4 · Invitation */}
      <section className={`${styles.section} ${styles.final}`} aria-labelledby="final-title">
        <div className={styles.finalCopy}>
          <p className={styles.finalEyebrow} data-reveal="fade">{copy.final.eyebrow}</p>
          <h2 id="final-title" data-reveal="lines" style={delay(80)}>{copy.final.title}</h2>
          <div data-reveal="fade" style={delay(300)}>
            <p>{copy.final.text}</p>
            <div className={styles.finalActions}>
              <ReserveLink className={styles.primary} source="ambientes" fill>{copy.final.action}</ReserveLink>
              <Link className={styles.secondary} href="/suites" data-fill>{copy.final.suites}</Link>
            </div>
            <Link className={styles.back} href="/" data-underline data-nudge="next">{copy.final.back}<span aria-hidden="true" data-icon>→</span></Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
