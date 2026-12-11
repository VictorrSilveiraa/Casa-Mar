"use client";

import Link from "next/link";
import { fill } from "@/lib/i18n/format";
import { useI18n, useLocalizedHref } from "./I18nProvider";
import type { ImageKey } from "@/lib/images";
import { useSnapCarousel } from "@/lib/useSnapCarousel";
import { CarouselControls } from "./CarouselControls";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";
import styles from "./SuitesShowcase.module.css";

export function SuitesShowcase() {
  const { copy: { suites: copy, ui } } = useI18n();
  const href = useLocalizedHref();
  const images = copy.images;
  const { trackRef, itemRef, active, stopCount, goTo, onScroll } = useSnapCarousel(images.length);

  return (
    <section id="suites" className={styles.section} aria-label={ui.showcase.label}>
      <div className={styles.intro}>
        <SectionHeading title={copy.title} />
        {/* 03/12/2026: the invitation leads to the suites page (it used to open the gallery). */}
        <Link href={href("/suites")} className={styles.cta} data-fill>{copy.action}</Link>
      </div>

      <div ref={trackRef} className={styles.track} onScroll={onScroll} data-reveal="slide" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
        {images.map((image, index) => (
          <article ref={itemRef(index)} className={styles.frame} key={image} aria-label={fill(ui.showcase.slide, { current: index + 1 })}>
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
        previousLabel={ui.showcase.previous}
        nextLabel={ui.showcase.next}
      />
    </section>
  );
}
