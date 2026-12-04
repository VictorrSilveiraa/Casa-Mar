"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import styles from "./CountUp.module.css";

const DURATION = 1600;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * A number that counts up from zero the first time it is revealed (03/12/2026, /suites facts).
 * The page always renders the final value (no JavaScript, screen readers, reduced motion);
 * with motion on, the visible digits drop to zero before paint and run up once, starting when the
 * closest [data-reveal] ancestor is marked visible by lib/motion.ts (or when scrolled into view).
 * Digits are tabular, so the width never jumps while counting.
 */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const digits = useRef<HTMLSpanElement>(null);
  const target = Number.parseInt(value, 10);
  const width = value.length;
  const format = (n: number) => String(n).padStart(width, "0");

  // Before paint: show zero, unless motion is reduced or JavaScript-only motion is off.
  useLayoutEffect(() => {
    const node = digits.current;
    if (!node || Number.isNaN(target)) return;
    if (!document.documentElement.classList.contains("js")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.textContent = format(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  useEffect(() => {
    const node = digits.current;
    if (!node || Number.isNaN(target) || node.textContent === value) return;
    let frame = 0;
    let timer = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DURATION);
        node.textContent = format(Math.round(easeOut(progress) * target));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    const host = node.closest<HTMLElement>("[data-reveal]");
    if (host) {
      if (host.dataset.visible) { run(); return () => window.cancelAnimationFrame(frame); }
      const observer = new MutationObserver(() => {
        if (!host.dataset.visible) return;
        observer.disconnect();
        // Follow the reveal's own delay, so the count starts with the line drawing.
        const delay = Number.parseInt(getComputedStyle(host).getPropertyValue("--reveal-delay"), 10) || 0;
        timer = window.setTimeout(run, delay);
      });
      observer.observe(host, { attributes: true, attributeFilter: ["data-visible"] });
      return () => { observer.disconnect(); window.clearTimeout(timer); window.cancelAnimationFrame(frame); };
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      run();
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => { observer.disconnect(); window.cancelAnimationFrame(frame); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, value]);

  return (
    <span className={className}>
      <span className={styles.digits} ref={digits} aria-hidden="true">{value}</span>
      <span className={styles.value}>{value}</span>
    </span>
  );
}
