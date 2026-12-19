import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site.config";
import { defaultLocale, localeMeta, locales } from "@/lib/i18n/config";
import { alternatesFor, pageKeys } from "@/lib/i18n/routes";

/** Data da última revisão dos textos: buscadores e IAs preferem conteúdo com data. Atualize ao mudar o conteúdo. */
const contentUpdatedAt = "2026-12-19";

/** Every page in the four languages, each listing its translations (hreflang). Empty until siteUrl is set. */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteConfig.siteUrl;
  if (!origin) return [];
  return pageKeys.flatMap((page) => {
    const paths = alternatesFor(page);
    const languages = Object.fromEntries([
      ...locales.map((code) => [localeMeta[code].htmlLang, `${origin}${paths[code]}`]),
      ["x-default", `${origin}${paths[defaultLocale]}`],
    ]);
    return locales.map((locale) => ({
      url: `${origin}${paths[locale]}`,
      lastModified: contentUpdatedAt,
      priority: page === "home" ? 1 : page === "privacy" || page === "terms" ? 0.3 : 0.7,
      changeFrequency: page === "privacy" || page === "terms" ? ("yearly" as const) : ("monthly" as const),
      alternates: { languages },
    }));
  });
}
