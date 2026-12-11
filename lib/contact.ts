import { siteConfig } from "./site.config";
import { defaultLocale, type Locale } from "./i18n/config";
import { localizeHref } from "./i18n/routes";

/**
 * Single destination for every "Reservar" action on the site.
 * With `whatsappNumber` set in site.config.ts, all reservation buttons open WhatsApp.
 * While it is empty, they scroll to the FAQ instead of inventing a contact.
 */
export const reservationLink = siteConfig.whatsappNumber
  ? { href: `https://wa.me/${siteConfig.whatsappNumber}`, external: true }
  : { href: "/#informacoes", external: false };

/** Contact links derived from site.config.ts — the only place to change the phone, the Instagram or the Google profile. */
const instagramHandle: string = siteConfig.instagramHandle;
export const instagram = instagramHandle
  ? { handle: `@${instagramHandle.replace(/^@/, "")}`, href: `https://www.instagram.com/${instagramHandle.replace(/^@/, "")}` }
  : null;
export const phoneLink = { display: siteConfig.phone.display, href: `tel:${siteConfig.phone.e164}` };
/** Outside Portuguese the number shows with the country code (+55), the way a visitor from abroad dials it. */
export const phoneFor = (locale: Locale) => ({ ...phoneLink, display: locale === defaultLocale ? siteConfig.phone.display : siteConfig.phone.international });

/**
 * The reservation link in one language (11/12/2026): the same WhatsApp conversation, opened with `message` already written
 * when there is one (lib/content.ts → ui.whatsappMessage: empty in Portuguese, so the team sees the visitor's language
 * from the first line in the others). Without a number, the FAQ of that language.
 */
export function reservationFor(locale: Locale, message: string) {
  if (!reservationLink.external) return { href: localizeHref(locale, reservationLink.href), external: false };
  return { href: message ? `${reservationLink.href}?text=${encodeURIComponent(message)}` : reservationLink.href, external: true };
}
export const googleProfile = siteConfig.googleProfileUrl;
