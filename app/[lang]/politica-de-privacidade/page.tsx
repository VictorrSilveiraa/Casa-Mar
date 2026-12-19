import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/i18n/metadata";
import { LegalDocument } from "@/components/LegalDocument";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, content } = await getI18n();
  const { metadata } = content.privacyPage;
  return pageMetadata(locale, "privacy", { title: metadata.title, description: metadata.description, imageAlt: metadata.imageAlt });
}

/** Política de Privacidade (19/12/2026, pedido do proprietário): composição em components/LegalDocument.tsx, textos em lib/legal.ts. */
export default function PrivacyPage() {
  return <LegalDocument page="privacy" />;
}
