"use client";

import { useMemo, useRef, useState, type CSSProperties } from "react";
import { images, type ImageKey } from "@/lib/images";
import { ResponsiveImage } from "./ResponsiveImage";
import { fill } from "@/lib/i18n/format";
import { useI18n } from "./I18nProvider";
import { SuitesViewer, type ViewerCategory } from "./SuitesViewer";
import styles from "./EnvironmentsGallery.module.css";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

type Entry = { image: ImageKey; category: number; index: number };

/**
 * Environments gallery (/ambientes, 04/12/2026). Every chosen photo, in each space's sequence, on ink.
 * Filters: Todos + one per space (data-choice, aria-pressed). The photos sit in justified rows: each keeps its
 * own proportions (no crop), rows share one height and fill the width (flex-grow ∝ aspect ratio).
 * A click opens the full-screen viewer shared with the suites page (SuitesViewer), on that space's photos.
 */
export function EnvironmentsGallery() {
  const { copy: { environmentsGallery: copy, ui } } = useI18n();
  const categories = copy.categories as unknown as readonly ViewerCategory[];
  const everything = useMemo<Entry[]>(() => categories.flatMap((category, categoryIndex) => category.items.map((item, index) => ({ image: item.image, category: categoryIndex, index }))), [categories]);
  const [filter, setFilter] = useState(-1);
  const [viewer, setViewer] = useState<{ open: boolean; category: number; index: number }>({ open: false, category: 0, index: 0 });
  const grid = useRef<HTMLDivElement>(null);

  const entries = useMemo(() => (filter < 0 ? everything : everything.filter((entry) => entry.category === filter)), [filter, everything]);
  const filters = [{ id: "todos", label: copy.all, value: -1 }, ...categories.map((category, index) => ({ id: category.id, label: category.label, value: index }))];

  return (
    <section id="galeria" className={styles.section} aria-labelledby="galeria-title">
      <div className={styles.inner}>
        <header className={styles.head}>
          <h2 id="galeria-title" className={styles.title} data-reveal="lines">{copy.title}</h2>
          <div className={styles.filters} role="group" aria-label={copy.filtersLabel} data-reveal="fade" style={delay(180)}>
            {filters.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={styles.filter}
                aria-pressed={filter === entry.value}
                data-choice
                onClick={() => setFilter(entry.value)}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </header>

        <p className={styles.srOnly} aria-live="polite" aria-atomic="true">{fill(copy.count, { count: entries.length })}</p>

        {/* Each photo reveals on its own (a tall wrapper would wait for 18% of its height); a new filter remounts the grid, so its photos rise in again. */}
        <div key={filter} ref={grid} className={styles.grid}>
            {entries.map((entry, position) => {
              const data = images[entry.image];
              const total = categories[entry.category].items.length;
              return (
                <button
                  key={entry.image}
                  type="button"
                  className={styles.item}
                  data-photo={entry.image}
                  data-nudge="expand"
                  data-reveal="fade"
                  style={{ "--r": (data.width / data.height).toFixed(4), "--reveal-delay": `${(position % 4) * 70}ms` } as CSSProperties}
                  aria-label={fill(copy.openItem, { label: categories[entry.category].label, current: entry.index + 1, total })}
                  onClick={() => setViewer({ open: true, category: entry.category, index: entry.index })}
                >
                  <ResponsiveImage image={entry.image} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 50vw, 34vw" className={styles.photo} />
                  <span className={styles.expand} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" data-icon><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
                  </span>
                </button>
              );
            })}
        </div>
      </div>

      <SuitesViewer
        open={viewer.open}
        categories={categories}
        category={viewer.category}
        index={viewer.index}
        onChange={(category, index) => setViewer((current) => ({ ...current, category, index }))}
        onClose={() => {
          const image = categories[viewer.category].items[viewer.index]?.image;
          setViewer((current) => ({ ...current, open: false }));
          // Focus returns to the photo now on screen in the viewer, if the current filter shows it; else to the first photo.
          window.requestAnimationFrame(() => {
            const target = grid.current?.querySelector<HTMLElement>(`[data-photo="${image}"]`) ?? grid.current?.querySelector<HTMLElement>("button");
            target?.focus({ preventScroll: false });
          });
        }}
        labels={{ title: copy.label, close: copy.close, previous: copy.previous, next: copy.next, tabs: copy.filtersLabel, photo: ui.viewer.photo, of: ui.viewer.of }}
      />
    </section>
  );
}
