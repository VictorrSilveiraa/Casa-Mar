import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { getI18n } from "@/lib/i18n/server";
import type { Content } from "@/lib/i18n/types";
import { fill } from "@/lib/i18n/format";
import { localizeHref } from "@/lib/i18n/routes";
import { pageMetadata } from "@/lib/i18n/metadata";
import { imageSrcSet, imageUrl, type ImageKey } from "@/lib/images";
import { EnvironmentIndex } from "@/components/EnvironmentIndex";
import { EnvironmentsGallery } from "@/components/EnvironmentsGallery";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ReserveLink } from "@/components/ReserveLink";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";
import { StructuredData } from "@/components/StructuredData";
import styles from "./page.module.css";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;
type Chapter = Content["environmentsPage"]["chapters"][number];
/** Same number of chapters in every language (lib/i18n/types.ts keeps the lists' length). */
const CHAPTERS: Content["environmentsPage"]["chapters"]["length"] = 5;

export async function generateMetadata(): Promise<Metadata> {
  const { locale, content } = await getI18n();
  const { metadata } = content.environmentsPage;
  return pageMetadata(locale, "environments", { title: metadata.title, description: metadata.description, imageAlt: metadata.imageAlt });
}

/** The overline of each chapter: its number, a hairline drawn from the left, the space's name. */
function Overline({ index, label }: { index: number; label: string }) {
  return (
    <p className={styles.overline} data-reveal="rule">
      <span className={styles.overlineNumber}>{String(index + 1).padStart(2, "0")}</span>
      <span className={styles.overlineTotal} aria-hidden="true">/ {String(CHAPTERS).padStart(2, "0")}</span>
      <span className={styles.overlineLabel}>{label}</span>
    </p>
  );
}

/**
 * One chapter per space. "framed": overline, a wide photo inside the margins, then the text (sticky on desktop)
 * beside two landscape photos (3:2) that scroll past it, one under the other.
 * "bleed": the photo runs edge to edge with the title over it, then the same text and photos below.
 * Chapters alternate sides (odd: text left; even: text right) and grounds (sand on the even framed ones).
 */
function EnvironmentChapter({ chapter, index, highlights }: { chapter: Chapter; index: number; highlights: string }) {
  const side = index % 2 === 0 ? "left" : "right";
  const titleId = `${chapter.id}-title`;
  const [first, second] = chapter.images as readonly ImageKey[];
  const bleed = chapter.layout === "bleed";

  const body = (
    <div className={`${styles.container} ${styles.body}`}>
      <div className={styles.text}>
        {bleed ? null : <h2 id={titleId} className={styles.title} data-reveal="lines">{chapter.title}</h2>}
        <div className={styles.paragraphs} data-reveal="fade" style={delay(bleed ? 0 : 200)}>{chapter.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
        <ul className={styles.details} aria-label={fill(highlights, { label: chapter.label })}>
          {chapter.details.map((detail, position) => <li key={detail} data-reveal="fade" style={delay(260 + position * 110)}>{detail}</li>)}
        </ul>
      </div>
      <div className={styles.figures}>
        <div className={styles.figure} data-reveal="image" style={delay(80)}><ResponsiveImage image={first} sizes="(max-width: 900px) 100vw, 52vw" /></div>
        <div className={styles.figure} data-reveal="image" style={delay(120)}><ResponsiveImage image={second} sizes="(max-width: 900px) 100vw, 52vw" /></div>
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
export default async function EnvironmentsPage() {
  const { locale, content } = await getI18n();
  const copy = content.environmentsPage;
  preload(imageUrl("environmentsBannerMobile", 1440, "avif"), { as: "image", imageSrcSet: imageSrcSet("environmentsBannerMobile", "avif"), imageSizes: "100vw", type: "image/avif", media: "(max-width: 767px)", fetchPriority: "high" });
  preload(imageUrl("environmentsBanner", 3200, "avif"), { as: "image", imageSrcSet: imageSrcSet("environmentsBanner", "avif"), imageSizes: "100vw", type: "image/avif", media: "(min-width: 768px)", fetchPriority: "high" });

  const index = copy.chapters.map((chapter) => ({ id: chapter.id, label: chapter.label, hint: chapter.hint, cover: chapter.cover as ImageKey }));

  return <>
    <a className="skip-link" href="#conteudo">{content.ui.skipLink}</a>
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
      {copy.chapters.map((chapter, position) => <EnvironmentChapter key={chapter.id} chapter={chapter} index={position} highlights={content.ui.highlights} />)}

      {/* 3 · Every photo */}
      <EnvironmentsGallery />

      {/* 4 · Invitation */}
      <section className={`${styles.section} ${styles.final}`} aria-labelledby="final-title">
        <div className={styles.finalCopy}>
          <h2 id="final-title" data-reveal="lines" style={delay(80)}>{copy.final.title}</h2>
          <div data-reveal="fade" style={delay(300)}>
            <div className={styles.finalActions}>
              <ReserveLink className={styles.primary} source="ambientes" fill>{copy.final.action}</ReserveLink>
              <Link className={styles.secondary} href={localizeHref(locale, "/suites")} data-fill>{copy.final.suites}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <StructuredData page="environments" />
  </>;
}
