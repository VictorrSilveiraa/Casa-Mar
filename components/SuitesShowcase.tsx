"use client";

import Link from "next/link";
import { content } from "@/lib/content";
import type { ImageKey } from "@/lib/images";
import { useSnapCarousel } from "@/lib/useSnapCarousel";
import { CarouselControls } from "./CarouselControls";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";
import styles from "./SuitesShowcase.module.css";

export function SuitesShowcase() {
  const images = content.suites.images;
  const { trackRef, itemRef, active, stopCount, goTo, onScroll } = useSnapCarousel(images.length);

  return (
    <section id="suites" className={styles.section} aria-label="Suítes da Casa Praiamar">
      <div className={styles.intro}>
        <SectionHeading title={content.suites.title} />
        {/* 03/12/2026: the invitation leads to the suites page (it used to open the gallery). */}
        <Link href="/suites" className={styles.cta} data-fill>{content.suites.action}</Link>
      </div>

      <div ref={trackRef} className={styles.track} onScroll={onScroll} data-reveal="slide" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
        {images.map((image, index) => (
          <article ref={itemRef(index)} className={styles.frame} key={image} aria-label={`Vista ${index + 1} das suítes`}>
            <ResponsiveImage image={image as ImageKey} sizes="(max-width: 767px) 84vw, (max-width: 1200px) 62vw, 52vw" />
          </article>
        ))}
      </div>

      <CarouselControls
        className={styles.controls}
        style={{ "--reveal-delay": "320ms" } as React.CSSProperties}
        active={active}
        stopCount={stopCount}
        onPrevious={() => goTo(active - 1)}
        onNext={() => goTo(active + 1)}
        previousLabel="Suíte anterior"
        nextLabel="Próxima suíte"
      />
    </section>
  );
}
