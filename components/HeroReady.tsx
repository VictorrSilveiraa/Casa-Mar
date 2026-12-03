"use client";

import { useEffect } from "react";

/**
 * Marks the hero `data-ready` when its entrance may play: as the opening curtain starts to leave
 * (html[data-intro] appears), or right away when the curtain is already gone (arrival from another
 * page, back/forward). Two frames first, so the hidden state is painted and the entrance transitions.
 * Without JavaScript html.js is never set, so the hero is simply visible. Renders nothing.
 */
export function HeroReady({ id }: { id: string }) {
  useEffect(() => {
    const section = document.getElementById(id);
    if (!section) return;
    const root = document.documentElement;
    let first = 0;
    let second = 0;
    const ready = () => {
      first = window.requestAnimationFrame(() => {
        second = window.requestAnimationFrame(() => { section.dataset.ready = "true"; });
      });
    };
    const observer = new MutationObserver(() => {
      if (!root.dataset.intro) return;
      observer.disconnect();
      ready();
    });
    if (root.dataset.intro) ready();
    else observer.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
    return () => { observer.disconnect(); window.cancelAnimationFrame(first); window.cancelAnimationFrame(second); };
  }, [id]);
  return null;
}
