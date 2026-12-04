"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { ImageKey } from "@/lib/images";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./EnvironmentIndex.module.css";

type Item = { id: string; label: string; hint: string; cover: ImageKey };
type Props = { items: readonly Item[]; label: string };

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/**
 * Index of the environments (/ambientes, 04/12/2026): one large serif line per space, numbered, on hairlines,
 * each an anchor to its chapter. Where a fine pointer can hover (desktop), a photo of the space follows the cursor
 * over the list: it opens from the bottom when the pointer enters, the photos crossfade from line to line and it
 * trails the cursor with a soft lag (lerp). Phones show a small photo at the start of each line instead.
 * The list uses data-quiet (the other lines step back) and data-nudge (the arrow steps forward): docs/REGRAS-INTERACAO.md.
 */
export function EnvironmentIndex({ items, label }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, placed: false });

  useEffect(() => () => cancelAnimationFrame(position.current.raf), []);

  const step = () => {
    const state = position.current;
    state.x += (state.tx - state.x) * 0.16;
    state.y += (state.ty - state.y) * 0.16;
    frame.current?.style.setProperty("translate", `${state.x}px ${state.y}px`);
    state.raf = Math.abs(state.tx - state.x) + Math.abs(state.ty - state.y) > 0.4 ? requestAnimationFrame(step) : 0;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !frame.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    const state = position.current;
    // The photo rides just right of the cursor, so the name under it stays readable; it never leaves the list.
    state.tx = Math.min(event.clientX - box.left + 40, box.width - frame.current.offsetWidth);
    state.ty = event.clientY - box.top - frame.current.offsetHeight / 2;
    if (!state.placed) { state.x = state.tx; state.y = state.ty; state.placed = true; }
    if (!state.raf) state.raf = requestAnimationFrame(step);
  };

  return (
    <div className={styles.index} onPointerMove={onPointerMove} onPointerLeave={() => { setActive(null); position.current.placed = false; }}>
      <nav aria-label={label}>
        <ol className={styles.list} data-quiet>
          {items.map((item, index) => (
            <li key={item.id} className={styles.item} data-reveal="rule" style={delay(index * 90)}>
              <a
                href={`#${item.id}`}
                className={styles.link}
                data-nudge="next"
                onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}
                onFocus={() => setActive(null)}
              >
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.thumb} aria-hidden="true"><ResponsiveImage image={item.cover} sizes="5rem" still /></span>
                <span className={styles.name}>{item.label}</span>
                <span className={styles.hint}>{item.hint}</span>
                <span className={styles.arrow} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.2" data-icon><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div ref={frame} className={styles.preview} data-show={active !== null ? "" : undefined} aria-hidden="true">
        {items.map((item, index) => (
          <div key={item.id} className={styles.previewImage} data-on={index === active ? "" : undefined}>
            <ResponsiveImage image={item.cover} sizes="20rem" still />
          </div>
        ))}
      </div>
    </div>
  );
}
