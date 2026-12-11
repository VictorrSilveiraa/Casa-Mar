import type { Metadata } from "next";
import { siteConfig } from "../site.config";
import { localeMeta, locales, type Locale } from "./config";
import { alternatesFor, pathFor, type PageKey } from "./routes";

/**
 * Origin for absolute URLs in metadata (Open Graph images, hreflang). siteConfig.siteUrl wins; until a domain is set,
 * Vercel's production address is used, and localhost in development.
 */
export const siteOrigin = siteConfig.siteUrl
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

type PageMeta = { title: string; description: string; image: { url: string; width: number; height: number; alt?: string } };

/**
 * Metadata of one page in one language: title, description, Open Graph and Twitter, hreflang for the four languages
 * (x-default is Portuguese) and the canonical address only once siteUrl is configured (AGENTS.md §12).
 */
export function pageMetadata(locale: Locale, page: PageKey, { title, description, image }: PageMeta): Metadata {
  const paths = alternatesFor(page);
  const languages = Object.fromEntries(locales.map((code) => [localeMeta[code].htmlLang, paths[code]]));
  return {
    title,
    description,
    alternates: {
      ...(siteConfig.siteUrl ? { canonical: `${siteConfig.siteUrl}${pathFor(locale, page)}` } : {}),
      languages: { ...languages, "x-default": paths.pt },
    },
    openGraph: {
      type: "website",
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((code) => code !== locale).map((code) => localeMeta[code].ogLocale),
      siteName: siteConfig.name,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
