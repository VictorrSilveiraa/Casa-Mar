"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { onIntroDone, startReveals } from "@/lib/motion";

/**
 * Boots the scroll reveal system once the opening loader is done, and again on every page change
 * (the layout persists between pages, so new [data-reveal] elements must be observed). Renders nothing.
 */
export function MotionController() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.dataset.motion = "ready";
    let stop: (() => void) | undefined;
    let frame = 0;
    // One frame later: the new page's elements are in the DOM before they are collected.
    const unsubscribe = onIntroDone(() => { frame = window.requestAnimationFrame(() => { stop = startReveals(); }); });
    return () => { unsubscribe(); window.cancelAnimationFrame(frame); stop?.(); };
  }, [pathname]);
  return null;
}
