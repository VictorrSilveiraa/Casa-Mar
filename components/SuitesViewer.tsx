"use client";

import { useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { images, type ImageKey } from "@/lib/images";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./SuitesViewer.module.css";

export type ViewerCategory = { id: string; label: string; items: readonly { image: ImageKey }[] };

type Props = {
  open: boolean;
  categories: readonly ViewerCategory[];
  category: number;
  index: number;
  onChange: (category: number, index: number) => void;
  onClose: () => void;
  /** photo / of: the counter read aloud ("Foto 3 de 9", "Photo 3 of 9", "Photo 3 sur 9"). */
  labels: { title: string; close: string; previous: string; next: string; tabs: string; photo: string; of: string };
};

/**
 * Full-screen viewer for the suites gallery (03/12/2026). Native <dialog> over the whole screen:
 * the photo whole (contain) on ink, large arrows at the sides, Quarto/Banheiro on top and the thumbnails
 * below. Keyboard (arrows, Esc), swipe, focus kept inside and returned on close,
 * page scroll locked while open; the gallery puts focus back on its centre photo. Shares its position with the gallery, so closing lands on the same photo.
 */
export function SuitesViewer({ open, categories, category, index, onChange, onClose, labels }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const items = categories[category].items;
  const count = items.length;
  const item = items[index] ?? items[0];
  const go = (next: number) => onChange(category, ((next % count) + count) % count);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      element.showModal();
      // showModal() focuses the first control (the Quarto tab); start on the dialog itself instead.
      element.focus({ preventScroll: true });
      // Lock the page and drop the reserved scrollbar gutter, so the viewer covers the whole screen.
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.scrollbarGutter = "auto";
    }
    if (!open && element.open) element.close();
  }, [open]);

  // Keep the active thumbnail in view (horizontal scroll of the strip only).
  useEffect(() => {
    const strip = thumbs.current;
    const current = strip?.querySelector<HTMLElement>("[aria-current='true']");
    if (!strip || !current || !open) return;
    strip.scrollTo({ left: current.offsetLeft - (strip.clientWidth - current.clientWidth) / 2, behavior: "smooth" });
  }, [index, category, open]);

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); go(index - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); go(index + 1); }
  };
  const onPointerDown = (event: PointerEvent) => { swipe.current = { x: event.clientX, y: event.clientY }; };
  const onPointerUp = (event: PointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(event.clientY - start.y)) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      tabIndex={-1}
      aria-label={labels.title}
      onKeyDown={onKey}
      onClose={() => {
        document.documentElement.style.overflow = "";
        document.documentElement.style.scrollbarGutter = "";
        onClose();
      }}
    >
      <div className={styles.top}>
        <div className={styles.tabs} role="group" aria-label={labels.tabs}>
          {categories.map((entry, position) => (
            <button key={entry.id} type="button" className={styles.tab} aria-pressed={position === category} data-choice onClick={() => { if (position !== category) onChange(position, 0); }}>
              {entry.label}
            </button>
          ))}
        </div>
        <p className={styles.count} aria-live="polite" aria-atomic="true">
          <span className={styles.srOnly}>{labels.photo} </span>{String(index + 1).padStart(2, "0")}<span aria-hidden="true"> / </span><span className={styles.srOnly}> {labels.of} </span>{String(count).padStart(2, "0")}
        </p>
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()} data-nudge="turn">
          <span>{labels.close}</span>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" data-icon><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>

      <div className={styles.stage} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { swipe.current = null; }}>
        <div key={`${category}-${item.image}`} className={styles.frame} style={{ aspectRatio: `${images[item.image].width} / ${images[item.image].height}`, "--ratio": images[item.image].width / images[item.image].height } as CSSProperties}>
          {open ? <ResponsiveImage image={item.image} sizes="100vw" className={styles.photo} still /> : null}
        </div>
        <button type="button" className={`${styles.arrow} ${styles.previous}`} onClick={() => go(index - 1)} aria-label={labels.previous} data-fill="invert" data-nudge="previous">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" data-icon><path d="M15 4l-8 8 8 8" /></svg>
        </button>
        <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => go(index + 1)} aria-label={labels.next} data-fill="invert" data-nudge="next">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" data-icon><path d="M9 4l8 8-8 8" /></svg>
        </button>
      </div>

      <div className={styles.bottom}>
        <div ref={thumbs} className={styles.thumbs}>
          {items.map((entry, position) => (
            <button key={entry.image} type="button" className={styles.thumb} aria-current={position === index} data-choice aria-label={`${labels.photo} ${position + 1} ${labels.of} ${count}`} onClick={() => go(position)}>
              {open ? <ResponsiveImage image={entry.image} sizes="7rem" still /> : null}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
