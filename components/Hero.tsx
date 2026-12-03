import type { CSSProperties } from "react";
import { content } from "@/lib/content";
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
 * HeroReady marks the section data-ready when the entrance may start. See Hero.module.css for timings.
 */
export function Hero({
  image = "heroDesktop",
  mobileImage = "heroMobile",
  eyebrow = content.hero.eyebrow,
  titleLines = content.hero.titleLines,
  scroll = { label: content.hero.scroll, href: "#a-casa" },
  variant = "full",
}: Props) {
  let word = 0;
  return (
    <section id="topo" className={`${styles.hero} ${variant === "banner" ? styles.banner : ""}`} aria-labelledby="hero-title">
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
      <a href={scroll.href} className={styles.scroll}>
        <span>{scroll.label}</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </a>
      <HeroReady id="topo" />
    </section>
  );
}
