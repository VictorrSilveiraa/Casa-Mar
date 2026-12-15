import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site.config";
import { defaultLocale, localeMeta, locales } from "@/lib/i18n/config";
import { alternatesFor, pageKeys } from "@/lib/i18n/routes";

/** Data da última revisão dos textos: buscadores e IAs preferem conteúdo com data. Atualize ao mudar o conteúdo. */
const contentUpdatedAt = "2026-12-15";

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
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.7,
      alternates: { languages },
    }));
  });
}
