"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { ImageKey } from "@/lib/images";
import { fill } from "@/lib/i18n/format";
import { useI18n } from "./I18nProvider";
import { ResponsiveImage } from "./ResponsiveImage";
import { SuitesViewer, type ViewerCategory } from "./SuitesViewer";
import styles from "./SuitesGallery.module.css";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/** Signed distance from the active slide, wrapping around so there is always a neighbour on each side. */
export function ringOffset(index: number, active: number, count: number) {
  let distance = index - active;
  if (distance > count / 2) distance -= count;
  if (distance < -count / 2) distance += count;
  return distance;
}

/**
 * Suites gallery (/suites, 03/12/2026, redesenho pedido pelo proprietário).
 * A Quarto/Banheiro selector on top; the stage runs the full width of the screen, one large photo in the
 * centre and its neighbours smaller and dimmed at the sides; the counter below (no captions, 03/12/2026). Arrows, swipe, keyboard; a click on the centre photo opens the full-screen viewer (SuitesViewer).
 * Slides move with transforms only; a slide that wraps around the ring jumps while hidden.
 */
export function SuitesGallery() {
  const { copy: { suitesGallery: copy, ui } } = useI18n();
  const categories = copy.categories as unknown as readonly ViewerCategory[];
  const [category, setCategory] = useState(0);
  // `from` is the slide that was active before the last move: slides that wrap around the ring jump while hidden.
  const [position, setPosition] = useState({ active: 0, from: 0 });
  const { active, from } = position;
  const [viewer, setViewer] = useState(false);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const items = categories[category].items;
  const count = items.length;
  const go = (index: number) => setPosition((current) => ({ active: ((index % count) + count) % count, from: current.active }));

  const choose = (next: number) => {
    if (next === category) return;
    setCategory(next);
    setPosition({ active: 0, from: 0 });
  };

  const onTabKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = (category + (event.key === "ArrowRight" ? 1 : -1) + categories.length) % categories.length;
    choose(next);
    tabs.current[next]?.focus();
  };

  const onStageKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); go(active - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); go(active + 1); }
  };

  const onPointerDown = (event: PointerEvent) => { drag.current = { x: event.clientX, y: event.clientY, moved: false }; };
  const onPointerMove = (event: PointerEvent) => {
    const start = drag.current;
    if (start && Math.abs(event.clientX - start.x) > 10 && Math.abs(event.clientX - start.x) > Math.abs(event.clientY - start.y)) start.moved = true;
  };
  const onPointerUp = (event: PointerEvent) => {
    const start = drag.current;
    if (!start) return;
    const distance = event.clientX - start.x;
    if (start.moved && Math.abs(distance) > 40) go(active + (distance < 0 ? 1 : -1));
    // Keep the flag until the click that follows this pointerup has been ignored.
    window.setTimeout(() => { drag.current = null; }, 0);
  };

  return (
    <section id="galeria" className={styles.section} aria-labelledby="galeria-title">
      <header className={styles.head}>
        <h2 id="galeria-title" className={styles.title} data-reveal="lines">{copy.title}</h2>
        <div className={styles.tabs} role="tablist" aria-label={copy.tabsLabel} onKeyDown={onTabKey} data-reveal="fade" style={{ ...delay(180), "--tab": category, "--tabs": categories.length } as CSSProperties}>
          <span className={styles.tabFill} aria-hidden="true" />
          {categories.map((entry, index) => (
            <button
              key={entry.id}
              ref={(node) => { tabs.current[index] = node; }}
              id={`galeria-tab-${entry.id}`}
              className={styles.tab}
              type="button"
              role="tab"
              aria-selected={index === category}
              data-choice
              aria-controls="galeria-painel"
              tabIndex={index === category ? 0 : -1}
              onClick={() => choose(index)}
            >
              {entry.label}
            </button>
          ))}
        </div>
      </header>

      <div
        id="galeria-painel"
        className={styles.gallery}
        role="tabpanel"
        aria-labelledby={`galeria-tab-${categories[category].id}`}
        aria-roledescription={ui.carousel}
        onKeyDown={onStageKey}
        data-reveal="fade"
        style={delay(260)}
      >
        <div
          key={categories[category].id}
          className={styles.stage}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { drag.current = null; }}
        >
          {items.map((item, index) => {
            const offset = ringOffset(index, active, count);
            const before = ringOffset(index, from, count);
            const place = offset === 0 ? "center" : Math.abs(offset) === 1 ? "side" : "far";
            return (
              <button
                key={item.image}
                type="button"
                className={styles.slide}
                data-place={place}
                data-nudge={place === "center" ? "expand" : undefined}
                data-jump={Math.abs(offset - before) > 1 ? "" : undefined}
                style={{ "--o": offset } as CSSProperties}
                tabIndex={place === "far" ? -1 : 0}
                aria-hidden={place === "far" ? true : undefined}
                aria-label={fill(place === "center" ? copy.openCount : copy.viewCount, { current: index + 1, total: count })}
                onClick={() => {
                  if (drag.current?.moved) return;
                  if (place === "center") setViewer(true);
                  else go(index);
                }}
              >
                <ResponsiveImage image={item.image as ImageKey} sizes="(max-width: 900px) 82vw, 64vw" className={styles.photo} />
                <span className={styles.expand} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" data-icon><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles.meta}>
          <button type="button" className={`${styles.arrow} ${styles.previous}`} onClick={() => go(active - 1)} aria-label={copy.previous} data-fill="invert" data-nudge="previous">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" data-icon><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <p className={styles.srOnly} aria-live="polite" aria-atomic="true">{fill(copy.status, { current: active + 1, total: count })}</p>
          <div className={styles.progress} aria-hidden="true">
            <span className={styles.counter}>{String(active + 1).padStart(2, "0")}</span>
            <span className={styles.bars}>
              {items.map((item, index) => <span key={item.image} className={styles.bar} data-active={index === active ? "" : undefined} />)}
            </span>
            <span className={styles.counter}>{String(count).padStart(2, "0")}</span>
          </div>
          <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => go(active + 1)} aria-label={copy.next} data-fill="invert" data-nudge="next">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" data-icon><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <SuitesViewer
        open={viewer}
        categories={categories}
        category={category}
        index={active}
        onChange={(nextCategory, nextIndex) => {
          if (nextCategory !== category) { setCategory(nextCategory); setPosition({ active: nextIndex, from: nextIndex }); }
          else setPosition((current) => ({ active: nextIndex, from: current.active }));
        }}
        onClose={() => {
          setViewer(false);
          // Focus returns to the photo now in the centre (the viewer may have changed photo or tab).
          window.requestAnimationFrame(() => document.querySelector<HTMLElement>("#galeria-painel [data-place=\"center\"]")?.focus({ preventScroll: true }));
        }}
        labels={{ title: copy.label, close: copy.close, previous: copy.previous, next: copy.next, tabs: copy.tabsLabel, photo: ui.viewer.photo, of: ui.viewer.of }}
      />
    </section>
  );
}
