"use client";

import type { CSSProperties } from "react";
import { content } from "@/lib/content";
import { images, type ImageKey } from "@/lib/images";
import { useSnapCarousel } from "@/lib/useSnapCarousel";
import { CarouselControls } from "./CarouselControls";
import { Lightbox } from "./Lightbox";
import { ResponsiveImage } from "./ResponsiveImage";
import { SectionHeading } from "./SectionHeading";
import styles from "./SuitesGallery.module.css";

const copy = content.suitesPage.gallery;

/**
 * Suites gallery (/suites, 03/12/2026): large photos on one line at their own proportions (desktop),
 * starting on the container edge and running off the right side, so the next photo is always announced.
 * Phones: one photo at a time, centred, same frame for all. Native scroll-snap; arrows and counter below.
 */
export function SuitesGallery() {
  const keys = copy.images as readonly ImageKey[];
  const { trackRef, itemRef, active, stopCount, goTo, onScroll } = useSnapCarousel(keys.length);
  return (
    <section id="galeria" className={styles.section} aria-labelledby="galeria-title">
      <div className={styles.intro}>
        <SectionHeading id="galeria-title" eyebrow={copy.eyebrow} title={copy.title} className={styles.heading} />
        <div className={styles.actionWrap} data-reveal="fade" style={{ "--reveal-delay": "240ms" } as CSSProperties}>
          <Lightbox label={copy.action} gallery="suites" className={styles.action} />
        </div>
      </div>

      <div ref={trackRef} className={styles.track} onScroll={onScroll} tabIndex={0} role="group" aria-label={copy.label} data-reveal="slide" style={{ "--reveal-delay": "160ms" } as CSSProperties}>
        {keys.map((key, index) => (
          <figure ref={itemRef(index)} className={styles.slide} key={key} style={{ "--ratio": `${images[key].width} / ${images[key].height}` } as CSSProperties} aria-label={`Foto ${index + 1} de ${keys.length}`}>
            <ResponsiveImage image={key} sizes="(max-width: 900px) 88vw, 70vw" />
          </figure>
        ))}
      </div>

      <CarouselControls
        className={styles.controls}
        style={{ "--reveal-delay": "320ms" } as CSSProperties}
        active={active}
        stopCount={stopCount}
        onPrevious={() => goTo(active - 1)}
        onNext={() => goTo(active + 1)}
        previousLabel="Foto anterior"
        nextLabel="Próxima foto"
      />
    </section>
  );
}
