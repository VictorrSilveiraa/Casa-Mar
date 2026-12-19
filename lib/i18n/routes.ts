import { defaultLocale, isLocale, locales, type Locale } from "./config";

/**
 * Endereços de cada página por idioma (11/12/2026). As pastas em app/[lang] usam o endereço em português;
 * proxy.ts traduz o endereço visível (/en/about) para a pasta (/en/quem-somos). Português não leva prefixo.
 * Para criar uma página nova: a pasta em app/[lang], uma chave aqui e o endereço em cada idioma.
 */
export const pageKeys = ["home", "about", "suites", "environments", "experiences", "contact", "privacy", "terms"] as const;
export type PageKey = (typeof pageKeys)[number];

export const slugs: Record<Locale, Record<PageKey, string>> = {
  pt: { home: "", about: "quem-somos", suites: "suites", environments: "ambientes", experiences: "experiencias", contact: "contato", privacy: "politica-de-privacidade", terms: "termos-de-uso" },
  en: { home: "", about: "about", suites: "suites", environments: "spaces", experiences: "experiences", contact: "contact", privacy: "privacy-policy", terms: "terms-of-use" },
  es: { home: "", about: "quienes-somos", suites: "suites", environments: "espacios", experiences: "experiencias", contact: "contacto", privacy: "politica-de-privacidad", terms: "terminos-de-uso" },
  fr: { home: "", about: "a-propos", suites: "suites", environments: "espaces", experiences: "experiences", contact: "contact", privacy: "politique-de-confidentialite", terms: "conditions-d-utilisation" },
};

const pageBySlug = (locale: Locale, slug: string) => pageKeys.find((key) => slugs[locale][key] === slug) ?? null;

/** Visible address of a page: "/" and "/quem-somos" in Portuguese, "/en" and "/en/about" in English. */
export function pathFor(locale: Locale, page: PageKey): string {
  const slug = slugs[locale][page];
  if (locale === defaultLocale) return `/${slug}`;
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}

/** Folder of a page inside app/[lang] (what the proxy rewrites to). */
export const internalPath = (locale: Locale, page: PageKey) => `/${locale}${slugs.pt[page] ? `/${slugs.pt[page]}` : ""}`;

/**
 * Reads a visible address. `page` is null when the address is not a page of the site (it becomes a 404).
 * `legacy` is true when a prefixed address uses the Portuguese slug (/en/quem-somos): the proxy redirects it to /en/about.
 */
export function parsePath(pathname: string): { locale: Locale; page: PageKey | null; prefixed: boolean; legacy: boolean } {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  const prefixed = isLocale(first);
  const locale: Locale = prefixed ? (first as Locale) : defaultLocale;
  const rest = prefixed ? segments.slice(1) : segments;
  if (rest.length > 1) return { locale, page: null, prefixed, legacy: false };
  const slug = rest[0] ?? "";
  const page = pageBySlug(locale, slug);
  if (page) return { locale, page, prefixed, legacy: false };
  const legacyPage = locale !== defaultLocale ? pageBySlug(defaultLocale, slug) : null;
  return { locale, page: legacyPage, prefixed, legacy: Boolean(legacyPage) };
}

/**
 * Translates an internal link written in Portuguese (as in lib/content.ts: "/suites", "/#localizacao", "/quem-somos")
 * into the same page in another language ("/en/suites", "/en#localizacao", "/en/about"). Anchors, external links and
 * tel:/mailto: pass through untouched.
 */
export function localizeHref(locale: Locale, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const hashIndex = href.indexOf("#");
  const path = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const page = pageBySlug(defaultLocale, path.replace(/^\/|\/$/g, ""));
  if (!page) return locale === defaultLocale ? href : `/${locale}${href}`;
  const target = pathFor(locale, page);
  // "/#topo" stays "/#topo"; "/en" + "#topo" reads "/en#topo".
  return `${target}${hash}`;
}

/** The same page in every language, for the language selector and hreflang. */
export const alternatesFor = (page: PageKey) => Object.fromEntries(locales.map((locale) => [locale, pathFor(locale, page)])) as Record<Locale, string>;
