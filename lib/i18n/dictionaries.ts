import { content as pt } from "../content";
import { enAlts, esAlts, frAlts, ptAlts } from "./alts";
import type { Locale } from "./config";
import { en } from "./content/en";
import { es } from "./content/es";
import { fr } from "./content/fr";
import type { Content, ImageAlts } from "./types";

/** Every text of the site per language. Server only: client components receive their part through I18nProvider. */
export const dictionaries: Record<Locale, Content> = { pt, en, es, fr };
export const altsByLocale: Record<Locale, ImageAlts> = { pt: ptAlts, en: enAlts, es: esAlts, fr: frAlts };

/** The texts client components read (header, menu, footer, map, FAQ, galleries): only these travel to the browser. */
export const clientCopy = (content: Content) => ({
  ui: content.ui,
  menu: content.menu,
  footer: content.footer,
  faq: content.faq,
  location: content.location,
  suites: content.suites,
  suitesGallery: content.suitesPage.gallery,
  environmentsGallery: content.environmentsPage.gallery,
});
export type ClientCopy = ReturnType<typeof clientCopy>;
