import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { content } from "@/lib/content";
import { imageSrcSet, imageUrl, type ImageKey } from "@/lib/images";
import { siteConfig } from "@/lib/site.config";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LocationSection } from "@/components/LocationSection";
import { ReserveLink } from "@/components/ReserveLink";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";
import styles from "./page.module.css";

const copy = content.aboutPage;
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
const chapters: readonly ChapterData[] = copy.chapters;

export const metadata: Metadata = {
  title: copy.metadata.title,
  description: copy.metadata.description,
  alternates: siteConfig.siteUrl ? { canonical: `${siteConfig.siteUrl}/quem-somos` } : undefined,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: copy.metadata.title,
    description: copy.metadata.description,
    images: [{ url: imageUrl("aboutBanner", 1440, "webp"), width: 1440, height: 960, alt: "Casa Praiamar ao anoitecer, com a ala das suítes acesa e a piscina iluminada" }],
  },
  twitter: { card: "summary_large_image", title: copy.metadata.title, description: copy.metadata.description, images: [imageUrl("aboutBanner", 1440, "webp")] },
};

/** The overline of each chapter: its number, a hairline drawn from the left, its name. */
function Overline({ index, label }: { index: number; label: string }) {
  return (
    <p className={styles.overline} data-reveal="rule">
      <span className={styles.overlineNumber}>{String(index + 1).padStart(2, "0")}</span>
      <span className={styles.overlineTotal} aria-hidden="true">/ {String(chapters.length).padStart(2, "0")}</span>
      <span className={styles.overlineLabel}>{label}</span>
    </p>
  );
}

/**
 * One chapter of the story. "bleed": the photo edge to edge with the title over it, then the text (sticky on desktop) beside two
 * landscape photos. "framed": overline and a wide photo inside the margins, then the same text and photos (text on the other side).
 * "portrait": the text beside one tall photo, closed by an editorial line. Grounds: off-white; sand on the framed one.
 */
function Chapter({ chapter, index }: { chapter: ChapterData; index: number }) {
  const side = index % 2 === 0 ? "left" : "right";
  const titleId = `${chapter.id}-title`;
  const { layout } = chapter;
  const images = chapter.images as readonly ImageKey[];

  const text = (withTitle: boolean) => (
    <div className={styles.text}>
      {withTitle ? <h2 id={titleId} className={styles.title} data-reveal="lines">{chapter.title}</h2> : null}
      <div className={styles.paragraphs} data-reveal="fade" style={delay(withTitle ? 200 : 0)}>{chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      {chapter.details ? (
        <ul className={styles.details} aria-label={`Destaques: ${chapter.label}`}>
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
export default function AboutPage() {
  preload(imageUrl("aboutBannerMobile", 1440, "avif"), { as: "image", imageSrcSet: imageSrcSet("aboutBannerMobile", "avif"), imageSizes: "100vw", type: "image/avif", media: "(max-width: 767px)", fetchPriority: "high" });
  preload(imageUrl("aboutBanner", 3200, "avif"), { as: "image", imageSrcSet: imageSrcSet("aboutBanner", "avif"), imageSizes: "100vw", type: "image/avif", media: "(min-width: 768px)", fetchPriority: "high" });

  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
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
      <Chapter chapter={chapters[0]} index={0} />

      <section className={styles.statement} aria-labelledby="statement-title">
        <div className={styles.statementImage} data-reveal="window"><ResponsiveImage image={copy.statement.image as ImageKey} sizes="(max-width: 767px) 240vw, 100vw" /></div>
        <div className={styles.statementScrim} aria-hidden="true" />
        <h2 id="statement-title" className={styles.statementTitle} data-reveal="lines" style={delay(200)}>{copy.statement.title}</h2>
      </section>

      {/* 3 · The house and its identity */}
      <Chapter chapter={chapters[1]} index={1} />
      <Chapter chapter={chapters[2]} index={2} />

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
          <p className={styles.finalEyebrow} data-reveal="fade">{copy.final.eyebrow}</p>
          <h2 id="final-title" data-reveal="lines" style={delay(80)}>{copy.final.title}</h2>
          <div data-reveal="fade" style={delay(300)}>
            <p>{copy.final.text}</p>
            <div className={styles.finalActions}>
              <ReserveLink className={styles.primary} source="quem-somos" fill>{copy.final.action}</ReserveLink>
              <Link className={styles.secondary} href="/ambientes" data-fill>{copy.final.environments}</Link>
            </div>
            <Link className={styles.back} href="/" data-underline data-nudge="next">{copy.final.back}<span aria-hidden="true" data-icon>→</span></Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
