import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./Hero.module.css";

/**
 * Hero (02/12/2026): full-bleed golden-hour photo, one short centred title, the place above it and a
 * quiet scroll cue. Entrance (after the opening curtain): the photo settles, a dark veil lifts, the
 * place draws in and the title rises word by word out of masks. See Hero.module.css for timings.
 */
export function Hero() {
  let word = 0;
  return (
    <section id="topo" className={styles.hero} aria-labelledby="hero-title">
      <ResponsiveImage image="heroDesktop" mobileImage="heroMobile" sizes="100vw" className={styles.photo} priority still />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.content}>
        <p className={styles.eyebrow}>{content.hero.eyebrow}</p>
        <h1 id="hero-title" className={styles.title}>
          {content.hero.titleLines.map((line) => (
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
      <a href="#a-casa" className={styles.scroll}>
        <span>{content.hero.scroll}</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </a>
    </section>
  );
}
