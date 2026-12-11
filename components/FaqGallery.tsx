"use client";

import { useEffect, useRef, useState } from "react";
import { fill } from "@/lib/i18n/format";
import { useI18n } from "./I18nProvider";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./FaqGallery.module.css";


/**
 * Three photos of the house that take turns every 3 s (09/12/2026, owner's request; exception to "no automatic
 * carousel", AGENTS.md §11). The beat is the CSS progress line on the active dash: when its animation ends, the next
 * photo slides in. That keeps the timer and the visible progress in step, and pausing is just pausing the animation.
 * It only runs while the photos are on screen, the tab is visible and nobody is hovering or focusing them; the
 * pause button stops it for good (WCAG 2.2.2). With reduced motion the line never runs, so the first photo stays.
 */
export function FaqGallery() {
  const { copy: { faq: { gallery }, ui } } = useI18n();
  const total = gallery.images.length;
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(element);
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);

  const show = (index: number) => {
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  };

  const running = inView && pageVisible && !held && !paused;

  return (
    <div
      ref={root}
      className={styles.gallery}
      role="region"
      aria-roledescription={ui.carousel}
      aria-label={gallery.label}
      data-running={running || undefined}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHeld(true); }}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false); }}
    >
      <div className={styles.frame} data-reveal="image-x">
        <div className={styles.track}>
          {gallery.images.map((key, index) => (
            <div
              key={key}
              className={styles.slide}
              data-state={index === active ? "active" : index === previous ? "leaving" : undefined}
              aria-hidden={index !== active}
              role="group"
              aria-roledescription={ui.photo}
              aria-label={fill(gallery.slide, { current: index + 1, total })}
            >
              <div className={styles.drift}><ResponsiveImage image={key} sizes="(max-width: 767px) calc(100vw - 2.5rem), 40vw" still /></div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.dashes}>
          {gallery.images.map((key, index) => (
            <button
              key={key}
              type="button"
              className={styles.dash}
              data-choice
              aria-current={index === active ? "true" : undefined}
              aria-label={fill(gallery.slide, { current: index + 1, total })}
              onClick={() => show(index)}
            >
              <span className={styles.line} onAnimationEnd={index === active ? () => show((active + 1) % total) : undefined} />
            </button>
          ))}
        </div>
        <button type="button" className={styles.pause} data-nudge="expand" aria-label={paused ? gallery.play : gallery.pause} aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
          <svg data-icon viewBox="0 0 16 16" aria-hidden="true">{paused ? <path d="M5 3.5v9l7-4.5z" /> : <path d="M5.5 3.5v9M10.5 3.5v9" />}</svg>
        </button>
      </div>
    </div>
  );
}
