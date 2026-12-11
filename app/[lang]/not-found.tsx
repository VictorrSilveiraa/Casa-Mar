import type { Metadata } from "next";
import Link from "next/link";
import { localizeHref } from "@/lib/i18n/routes";
import { getContent, getI18n } from "@/lib/i18n/server";

/** Tab title of the 404 in its language; Next already adds noindex to every 404. */
export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  return { title: `${content.ui.notFound.title.replace(/\.$/, "")} | Casa Praiamar`, robots: { index: false, follow: true } };
}

export default async function NotFound() {
  const { locale, content } = await getI18n();
  return <main className="not-found"><p>CASA PRAIAMAR</p><h1>{content.ui.notFound.title}</h1><Link href={localizeHref(locale, "/")} data-fill>{content.ui.notFound.action}</Link></main>;
}
