import { siteConfig } from "./site.config";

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
export const googleProfile = siteConfig.googleProfileUrl;
