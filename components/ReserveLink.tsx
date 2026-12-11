"use client";

import type { ReactNode } from "react";
import { reservationFor } from "@/lib/contact";
import { useI18n } from "./I18nProvider";
import { trackEvent } from "@/lib/analytics";

/** fill: boxed action (true) or boxed action that swaps its colours ("invert"); underline: text link. See docs/REGRAS-INTERACAO.md. */
type Props = { children: ReactNode; source: string; className?: string; onClick?: () => void; fill?: boolean | "invert"; underline?: boolean };

export function ReserveLink({ children, source, className, onClick, fill = false, underline = false }: Props) {
  const { locale, copy } = useI18n();
  const { href, external } = reservationFor(locale, copy.ui.whatsappMessage);
  return (
    <a
      className={className}
      href={href}
      data-reserve
      data-fill={fill === "invert" ? "invert" : fill ? "" : undefined}
      data-underline={underline || undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => {
        if (external) trackEvent("whatsapp_click", { source });
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
