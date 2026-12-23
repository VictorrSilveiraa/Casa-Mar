"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { parsePath } from "@/lib/i18n/routes";
import { useLocalizedHref } from "./I18nProvider";

type Props = { children: ReactNode; className?: string; label: string; onNavigate?: () => void };

/**
 * For any link to the home page: already there, glide to the top instead of navigating (the router ignores a link to the
 * address it is already on). From another page it does nothing and the link opens the home as usual.
 */
export function glideHome(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (parsePath(window.location.pathname).page !== "home") return;
  event.preventDefault();
  if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
  window.scrollTo({ top: 0, left: 0 });
}

/**
 * The brand mark (header and footer): always the top of the home page, in the visitor's language (23/12/2026, owner).
 * No "#topo" in the address: from the second click on, a link to the hash the page is already on does nothing.
 */
export function HomeLink({ children, className, label, onNavigate }: Props) {
  const href = useLocalizedHref();
  return <Link href={href("/")} className={className} aria-label={label} onClick={(event) => { onNavigate?.(); glideHome(event); }}>{children}</Link>;
}
