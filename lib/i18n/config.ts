/**
 * Idiomas do site (11/12/2026, pedido do proprietário): português (padrão, sem prefixo na URL), inglês, espanhol e francês.
 * Este arquivo não depende do Next e roda no servidor, no navegador e no proxy.
 */
export const locales = ["pt", "en", "es", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const isLocale = (value: string | undefined | null): value is Locale => (locales as readonly string[]).includes(value ?? "");

/**
 * htmlLang: atributo lang do <html> e hreflang. ogLocale: Open Graph. intl: formatação de números (km do mapa).
 * name: nome do idioma escrito no próprio idioma (é assim que cada visitante o reconhece no seletor). short: código do seletor.
 */
export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; intl: string; name: string; short: string }> = {
  pt: { htmlLang: "pt-BR", ogLocale: "pt_BR", intl: "pt-BR", name: "Português", short: "PT" },
  en: { htmlLang: "en", ogLocale: "en_US", intl: "en-US", name: "English", short: "EN" },
  es: { htmlLang: "es", ogLocale: "es_ES", intl: "es-ES", name: "Español", short: "ES" },
  fr: { htmlLang: "fr", ogLocale: "fr_FR", intl: "fr-FR", name: "Français", short: "FR" },
};
