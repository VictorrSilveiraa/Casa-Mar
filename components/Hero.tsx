import type { CSSProperties } from "react";
import { getContent } from "@/lib/i18n/server";
import type { ImageKey } from "@/lib/images";
import { HeroReady } from "./HeroReady";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Hero.module.css";

type Props = {
  image?: ImageKey;
  mobileImage?: ImageKey;
  /** null leaves the line out (suítes banner). */
  eyebrow?: string | null;
  titleLines?: readonly string[];
  scroll?: { label: string; href: string };
  /** "full" fills the first screen (home); "banner" is shorter, for inner pages (suítes). */
  variant?: "full" | "banner";
};

/**
 * Hero (02/12/2026): full-bleed photo, one short centred title in capitals, the place above it and a
 * quiet scroll cue. Entrance (after the opening curtain, or on arrival from another page): the photo
 * settles, a dark veil lifts, the place draws in and the title rises word by word out of masks.
 * Banner (inner pages, 23/12/2026): two leaves part over a still photo, left up and right down, then the title rises.
 * HeroReady marks the section data-ready when the entrance may start. See Hero.module.css for timings.
 */
export async function Hero({ image = "heroDesktop", mobileImage = "heroMobile", eyebrow: eyebrowProp, titleLines: titleLinesProp, scroll: scrollProp, variant = "full" }: Props) {
  // Defaults: the home hero, in the page's language.
  const { hero } = await getContent();
  const eyebrow = eyebrowProp === undefined ? hero.eyebrow : eyebrowProp;
  const titleLines = titleLinesProp ?? hero.titleLines;
  const scroll = scrollProp ?? { label: hero.scroll, href: "#a-casa" };
  let word = 0;
  return (
    <section id="topo" className={`${styles.hero} ${variant === "banner" ? styles.banner : ""}`} data-banner={variant === "banner" ? "" : undefined} aria-labelledby="hero-title">
      <ResponsiveImage image={image} mobileImage={mobileImage} sizes="100vw" className={styles.photo} priority still />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.content}>
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h1 id="hero-title" className={styles.title}>
          {titleLines.map((line) => (
            <span key={line} className={styles.line}>
              {line.split(" ").map((text, index, all) => (
                <span key={`${text}-${index}`}>
                  <span className={styles.word}><span style={{ "--w": word++ } as CSSProperties}>{text}</span></span>
                  {index < all.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          ))}
        </h1>
      </div>
      {/* Scroll cue (05/12/2026, owner): a round button with a mouse that bounces; a click glides to the next section. */}
      <a href={scroll.href} className={styles.scroll} aria-label={scroll.label} data-fill="invert">
        <span className={styles.mouse} aria-hidden="true">
          <svg viewBox="0 0 16 24" width="14" height="21" fill="none" stroke="currentColor" strokeWidth="1.3">
            <rect x="1" y="1" width="14" height="22" rx="7" />
            <path className={styles.wheel} d="M8 5.5v3.5" strokeLinecap="round" />
          </svg>
        </span>
      </a>
      <HeroReady id="topo" />
    </section>
  );
}
