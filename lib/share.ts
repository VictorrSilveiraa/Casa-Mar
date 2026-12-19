import type { ImageKey } from "./images";
import type { PageKey } from "./i18n/routes";

/**
 * Prévias de compartilhamento (15/12/2026): a imagem que aparece quando o link é enviado no WhatsApp, Instagram,
 * Facebook, LinkedIn, X, iMessage, Telegram, Slack e e-mail. Uma por página, a mesma nos quatro idiomas (sem texto
 * na imagem; título e descrição vêm traduzidos das metatags). Geradas por `npm run brand:share`
 * (scripts/generate-share-images.mjs) em 1200 × 630 JPEG, o formato aceito por todas as redes.
 * `position` = ponto focal do recorte (como object-position). Ao trocar uma foto, rode o script de novo e suba `version`
 * para que WhatsApp e Facebook busquem a imagem nova em vez da guardada em cache.
 */
export const shareImageSize = { width: 1200, height: 630 } as const;
export const shareImageVersion = 1;

export const shareImages: Record<PageKey, { image: ImageKey; position: string }> = {
  home: { image: "heroDesktop", position: "50% 62%" },
  about: { image: "aboutBanner", position: "50% 55%" },
  suites: { image: "suitesBanner", position: "50% 60%" },
  environments: { image: "environmentsBanner", position: "50% 60%" },
  experiences: { image: "rooftop3", position: "50% 62%" },
  contact: { image: "aboutPergola", position: "50% 55%" }, // mesma foto da página (contactPage.image)
  privacy: { image: "vistaMar2", position: "50% 60%" },
  terms: { image: "finalGarden", position: "50% 58%" },
};

export function shareImageUrl(page: PageKey): string {
  return `/share/${page}.jpg?v=${shareImageVersion}`;
}
