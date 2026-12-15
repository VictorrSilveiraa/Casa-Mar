import type { Metadata } from "next";
import { siteConfig } from "../site.config";
import { localeMeta, locales, type Locale } from "./config";
import { alternatesFor, pathFor, type PageKey } from "./routes";
import { shareImageSize, shareImageUrl } from "../share";

/**
 * Origin for absolute URLs in metadata (Open Graph images, hreflang). siteConfig.siteUrl wins; until a domain is set,
 * Vercel's production address is used, and localhost in development.
 */
export const siteOrigin = siteConfig.siteUrl
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

type PageMeta = { title: string; description: string; imageAlt: string };

/** Share preview of a page (lib/share.ts): absolute 1200×630 JPEG, the format every network and messenger accepts. */
export function shareImage(page: PageKey, alt: string) {
  const url = `${siteOrigin}${shareImageUrl(page)}`;
  return { url, secureUrl: url, type: "image/jpeg", ...shareImageSize, alt };
}

/**
 * Metadata of one page in one language: title, description, Open Graph and Twitter, hreflang for the four languages
 * (x-default is Portuguese) and the canonical address only once siteUrl is configured (AGENTS.md §12).
 * og:url and the share image are absolute, so WhatsApp, Facebook, LinkedIn, X, iMessage and Telegram show the preview.
 */
export function pageMetadata(locale: Locale, page: PageKey, { title, description, imageAlt }: PageMeta): Metadata {
  const paths = alternatesFor(page);
  const languages = Object.fromEntries(locales.map((code) => [localeMeta[code].htmlLang, paths[code]]));
  const image = shareImage(page, imageAlt);
  const url = `${siteOrigin}${pathFor(locale, page)}`;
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
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
