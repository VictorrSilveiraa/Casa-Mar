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
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LocationSection } from "@/components/LocationSection";
import { ReserveLink } from "@/components/ReserveLink";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";
import { StructuredData } from "@/components/StructuredData";
import styles from "./page.module.css";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

type ChapterData = {
  id: string;
  label: string;
  title: string;
  paragraphs: readonly string[];
  details?: readonly string[];
  highlight?: string;
  layout: "bleed" | "framed" | "portrait";
  cover?: string;
  images: readonly string[];
};
/** Same number of chapters in every language (the translations keep the lists' length). */
const CHAPTERS: Content["aboutPage"]["chapters"]["length"] = 3;

export async function generateMetadata(): Promise<Metadata> {
  const { locale, content } = await getI18n();
  const { metadata } = content.aboutPage;
  return pageMetadata(locale, "about", { title: metadata.title, description: metadata.description, imageAlt: metadata.imageAlt });
}

/** The overline of each chapter: its number, a hairline drawn from the left, its name. */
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
 * One chapter of the story. "bleed": the photo edge to edge with the title over it, then the text (sticky on desktop) beside two
 * landscape photos. "framed": overline and a wide photo inside the margins, then the same text and photos (text on the other side).
 * "portrait": the text beside one tall photo, closed by an editorial line. Grounds: off-white; sand on the framed one.
 */
function Chapter({ chapter, index, highlights }: { chapter: ChapterData; index: number; highlights: string }) {
  const side = index % 2 === 0 ? "left" : "right";
  const titleId = `${chapter.id}-title`;
  const { layout } = chapter;
  const images = chapter.images as readonly ImageKey[];

  const text = (withTitle: boolean) => (
    <div className={styles.text}>
      {withTitle ? <h2 id={titleId} className={styles.title} data-reveal="lines">{chapter.title}</h2> : null}
      <div className={styles.paragraphs} data-reveal="fade" style={delay(withTitle ? 200 : 0)}>{chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      {chapter.details ? (
        <ul className={styles.details} aria-label={fill(highlights, { label: chapter.label })}>
          {chapter.details.map((detail, position) => <li key={detail} data-reveal="fade" style={delay(260 + position * 110)}>{detail}</li>)}
        </ul>
      ) : null}
      {chapter.highlight ? <p className={styles.highlight} data-reveal="rule" style={delay(260)}><span data-reveal="fade" style={delay(420)}>{chapter.highlight}</span></p> : null}
    </div>
  );

  if (layout === "portrait") {
    return (
      <section id={chapter.id} className={styles.chapter} data-layout="portrait" aria-labelledby={titleId}>
        <div className={styles.container}>
          <Overline index={index} label={chapter.label} />
          <div className={`${styles.body} ${styles.portraitBody}`}>
            <div className={styles.text}>
              <h2 id={titleId} className={styles.title} data-reveal="lines">{chapter.title}</h2>
              <div className={styles.paragraphs} data-reveal="fade" style={delay(200)}>{chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              {chapter.highlight ? <p className={styles.highlight} data-reveal="rule" style={delay(300)}><span data-reveal="fade" style={delay(460)}>{chapter.highlight}</span></p> : null}
            </div>
            <div className={styles.portrait} data-reveal="image" style={delay(100)}><ResponsiveImage image={images[0]} sizes="(max-width: 900px) 100vw, 46vw" /></div>
          </div>
        </div>
      </section>
    );
  }

  const body = (
    <div className={`${styles.container} ${styles.body}`}>
      {text(layout !== "bleed")}
      <div className={styles.figures}>
        <div className={styles.figure} data-reveal="image" style={delay(80)}><ResponsiveImage image={images[0]} sizes="(max-width: 900px) 100vw, 52vw" /></div>
        <div className={styles.figure} data-reveal="image" style={delay(120)}><ResponsiveImage image={images[1]} sizes="(max-width: 900px) 100vw, 52vw" /></div>
      </div>
    </div>
  );

  if (layout === "bleed") {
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
    <section id={chapter.id} className={styles.chapter} data-layout="framed" data-side={side} data-ground="sand" aria-labelledby={titleId}>
      <div className={styles.container}>
        <Overline index={index} label={chapter.label} />
        <div className={styles.cover} data-reveal="window"><ResponsiveImage image={chapter.cover as ImageKey} sizes="(max-width: 900px) 100vw, 1360px" /></div>
      </div>
      {body}
    </section>
  );
}

/**
 * Quem somos (07/12/2026). The story of the house, written from the owner's idea (a sophisticated place for a beach with great
 * potential for kitesurf, genuinely from Ceará): banner → the origin (text and a tall photo) → three chapters (destino, a casa,
 * identidade) with one photo and one line between them → what guides us → the location → the invitation.
 * Motion uses the site's reveal primitives (app/motion.css); hover and press states the interaction primitives (app/interaction.css).
 */
export default async function AboutPage() {
  const { locale, content } = await getI18n();
  const copy = content.aboutPage;
  const chapters: readonly ChapterData[] = copy.chapters;
  const highlights = content.ui.highlights;
  preload(imageUrl("aboutBannerMobile", 1440, "avif"), { as: "image", imageSrcSet: imageSrcSet("aboutBannerMobile", "avif"), imageSizes: "100vw", type: "image/avif", media: "(max-width: 767px)", fetchPriority: "high" });
  preload(imageUrl("aboutBanner", 3200, "avif"), { as: "image", imageSrcSet: imageSrcSet("aboutBanner", "avif"), imageSizes: "100vw", type: "image/avif", media: "(min-width: 768px)", fetchPriority: "high" });

  return <>
    <a className="skip-link" href="#conteudo">{content.ui.skipLink}</a>
    <Header />
    <main id="conteudo">
      <Hero image="aboutBanner" mobileImage="aboutBannerMobile" eyebrow={null} titleLines={copy.hero.titleLines} scroll={{ label: copy.hero.scroll, href: "#apresentacao" }} variant="banner" />

      {/* 1 · The origin: text on the left, a tall photo on the right */}
      <section id="apresentacao" className={`${styles.section} ${styles.intro}`} aria-labelledby="intro-title">
        <div className={`${styles.container} ${styles.introGrid}`}>
          <div className={styles.introCopy}>
            <SectionHeading id="intro-title" title={copy.intro.title} />
            <div className={styles.paragraphs} data-reveal="fade" style={delay(200)}>{copy.intro.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
            <p className={styles.place} data-reveal="rule" style={delay(320)}>{copy.intro.place}</p>
          </div>
          <div className={styles.introImage} data-reveal="image" style={delay(120)}>
            <ResponsiveImage image={copy.intro.image as ImageKey} sizes="(max-width: 900px) 100vw, 42vw" />
          </div>
        </div>
      </section>

      {/* 2 · The destination, then one photo and one line */}
      <Chapter chapter={chapters[0]} index={0} highlights={highlights} />

      <section className={styles.statement} aria-labelledby="statement-title">
        <div className={styles.statementImage} data-reveal="window"><ResponsiveImage image={copy.statement.image as ImageKey} sizes="(max-width: 767px) 240vw, 100vw" /></div>
        <div className={styles.statementScrim} aria-hidden="true" />
        <h2 id="statement-title" className={styles.statementTitle} data-reveal="lines" style={delay(200)}>{copy.statement.title}</h2>
      </section>

      {/* 3 · The house and its identity */}
      <Chapter chapter={chapters[1]} index={1} highlights={highlights} />
      <Chapter chapter={chapters[2]} index={2} highlights={highlights} />

      {/* 4 · What guides us: four numbered principles on one hairline */}
      <section id="principios" className={`${styles.section} ${styles.values}`} aria-labelledby="values-title">
        <div className={styles.container}>
          <SectionHeading id="values-title" title={copy.values.title} className={styles.valuesHeading} />
          <dl className={styles.valuesList} data-reveal="rule" style={delay(160)}>
            {copy.values.items.map((item, index) => (
              <div key={item.term} className={styles.valuesItem} data-reveal="fade" style={delay(280 + index * 120)}>
                <dt><span className={styles.valuesIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item.term}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 5 · Where we are */}
      <LocationSection />

      {/* 6 · Invitation */}
      <section className={`${styles.section} ${styles.final}`} aria-labelledby="final-title">
        <div className={styles.finalCopy}>
          <h2 id="final-title" data-reveal="lines" style={delay(80)}>{copy.final.title}</h2>
          <div data-reveal="fade" style={delay(300)}>
            <div className={styles.finalActions}>
              <ReserveLink className={styles.primary} source="quem-somos" fill>{copy.final.action}</ReserveLink>
              <Link className={styles.secondary} href={localizeHref(locale, "/ambientes")} data-fill>{copy.final.environments}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <StructuredData page="about" />
  </>;
}
