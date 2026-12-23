"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Mouse or trackpad only: phones and tablets already scroll with the system's own inertia, and never download the library. */
const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** The page itself is not what should scroll: opening curtain, menu, a dialog or the full-screen map is in front. */
const pageLocked = () =>
  document.documentElement.dataset.intro !== "done"
  || document.body.classList.contains("menu-open")
  || document.fullscreenElement !== null
  || document.querySelector("dialog[open]") !== null;

/**
 * Smooth wheel scrolling (23/12/2026, pedido do proprietário), with Lenis and the reference site's own settings
 * (ankrahebergement.ca: defaults, lerp 0.1): each wheel notch glides to rest instead of jumping. The page still scrolls
 * natively underneath, so sticky elements, reveals, keyboard, scrollbar and #links behave as before.
 * Starts anew on every page, so no inertia crosses from one page to the next. Renders nothing.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.matchMedia(QUERY).matches) return;
    let cancelled = false;
    let stop = () => {};
    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        autoRaf: true,
        // Panels with their own scroll (legal index, address suggestions) keep it.
        allowNestedScroll: true,
        virtualScroll: () => !pageLocked(),
      });
      // A click on a link, or opening the menu, ends the glide, so it never fights the jump to a section.
      const halt = (event: MouseEvent) => {
        if (event.target instanceof Element && event.target.closest("a, button")) { lenis.stop(); lenis.start(); }
      };
      document.addEventListener("click", halt, true);
      stop = () => { document.removeEventListener("click", halt, true); lenis.destroy(); };
    });
    return () => { cancelled = true; stop(); };
  }, [pathname]);
  return null;
}
