import { lang } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "./config";
import { dictionaries, altsByLocale } from "./dictionaries";

/** Language of the page being rendered (the [lang] segment that proxy.ts fills in). Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return isLocale(value) ? value : defaultLocale;
}

/** Texts of the page being rendered. */
export async function getContent() {
  return dictionaries[await getLocale()];
}

/** Texts, alternative texts of the photos and the language, in one call. */
export async function getI18n() {
  const locale = await getLocale();
  return { locale, content: dictionaries[locale], alts: altsByLocale[locale] };
}
