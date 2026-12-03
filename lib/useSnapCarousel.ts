"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-snap carousel state shared by the suites track (home) and the suites gallery (/suites).
 * The track scrolls natively (touch, trackpad, keyboard); arrows step between distinct stops.
 * Desktop (above 900px): each item rests on the start edge. Phones and tablets: each item is centred.
 * On wide screens the last items may share one stop, so `stopCount` can be lower than the item count.
 */
export function useSnapCarousel(itemCount: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const frameRef = useRef<number | null>(null);
  const scrollEndRef = useRef<number | null>(null);
  const targetRef = useRef<number | null>(null);
  const stopsRef = useRef<number[]>([]);
  const [active, setActive] = useState(0);
  const [stopCount, setStopCount] = useState<number>(itemCount);

  const computeStops = (): number[] => {
    const track = trackRef.current;
    if (!track) return [];
    const desktop = window.matchMedia("(min-width: 901px)").matches;
    const padLeft = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    const max = track.scrollWidth - track.clientWidth;
    const trackLeft = track.getBoundingClientRect().left;
    const stops: number[] = [];
    for (const item of itemRefs.current) {
      if (!item) continue;
      const rect = item.getBoundingClientRect();
      const start = track.scrollLeft + rect.left - trackLeft;
      const target = desktop ? start - padLeft : start - (track.clientWidth - rect.width) / 2;
      const stop = Math.round(Math.max(0, Math.min(max, target)));
      if (!stops.length || stop - stops[stops.length - 1] > 8) stops.push(stop);
    }
    if (stops.length && max - stops[stops.length - 1] > 8) stops.push(Math.round(max));
    return stops;
  };

  const nearestStop = (left: number) => {
    const stops = stopsRef.current;
    let closest = 0;
    stops.forEach((stop, index) => { if (Math.abs(stop - left) < Math.abs(stops[closest] - left)) closest = index; });
    return closest;
  };

  const syncActiveFromTrack = () => {
    const track = trackRef.current;
    if (track) setActive(nearestStop(track.scrollLeft));
  };

  useEffect(() => {
    let timer = 0;
    const measure = () => {
      stopsRef.current = computeStops();
      setStopCount(Math.max(1, stopsRef.current.length));
      syncActiveFromTrack();
    };
    const frame = requestAnimationFrame(measure);
    const onResize = () => { window.clearTimeout(timer); timer = window.setTimeout(measure, 150); };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      if (scrollEndRef.current !== null) window.clearTimeout(scrollEndRef.current);
    };
    // The helpers only read refs; measuring once on mount and on resize is intended.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (index: number) => {
    // Re-measure: the track may have been revealed (it slides in) or resized since the last measure.
    stopsRef.current = computeStops();
    const stops = stopsRef.current;
    if (!stops.length) return;
    const next = Math.max(0, Math.min(stops.length - 1, index));
    targetRef.current = next;
    // Scroll only the track: scrollIntoView would also move the page vertically.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    trackRef.current?.scrollTo({ left: stops[next], behavior: reduce ? "auto" : "smooth" });
    setActive(next);
  };

  const onScroll = () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      if (targetRef.current === null) syncActiveFromTrack();
    });
    if (scrollEndRef.current !== null) window.clearTimeout(scrollEndRef.current);
    scrollEndRef.current = window.setTimeout(() => {
      targetRef.current = null;
      syncActiveFromTrack();
    }, 140);
  };

  const itemRef = (index: number) => (node: HTMLElement | null) => { itemRefs.current[index] = node; };

  return { trackRef, itemRef, active, stopCount, goTo, onScroll };
}
