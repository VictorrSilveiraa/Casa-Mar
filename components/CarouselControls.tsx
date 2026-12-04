import type { CSSProperties } from "react";
import styles from "./CarouselControls.module.css";

type Props = {
  active: number;
  stopCount: number;
  onPrevious: () => void;
  onNext: () => void;
  previousLabel: string;
  nextLabel: string;
  className?: string;
  style?: CSSProperties;
};

function Arrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false" data-icon className={direction === "previous" ? styles.previousIcon : undefined}>
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

/** Counter, progress hairline and arrows for the snap carousels (light on a dark ground). */
export function CarouselControls({ active, stopCount, onPrevious, onNext, previousLabel, nextLabel, className = "", style }: Props) {
  return (
    <div className={`${styles.controls} ${className}`} data-reveal="fade" style={style}>
      <p className={styles.counter} aria-live="polite"><span>{String(active + 1).padStart(2, "0")}</span> / {String(stopCount).padStart(2, "0")}</p>
      <span className={styles.progress} aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / stopCount})` }} /></span>
      <div className={styles.buttons}>
        <button type="button" aria-label={previousLabel} disabled={active === 0} onClick={onPrevious} data-fill="invert" data-nudge="previous"><Arrow direction="previous" /></button>
        <button type="button" aria-label={nextLabel} disabled={active >= stopCount - 1} onClick={onNext} data-fill="invert" data-nudge="next"><Arrow direction="next" /></button>
      </div>
    </div>
  );
}
