import { siteConfig } from "./site.config";
import { instagram, googleProfile } from "./contact";
import { localeMeta, locales, type Locale } from "./i18n/config";
import { pathFor, slugs, type PageKey } from "./i18n/routes";
import { siteOrigin } from "./i18n/metadata";
import { shareImageUrl } from "./share";
import type { Content } from "./i18n/types";

/**
 * Dados estruturados (JSON-LD) de cada página (15/12/2026, pedido do proprietário para a busca do Google).
 * Um único grafo por página: a Casa Praiamar como negócio local de hospedagem (LodgingBusiness, que já é um
 * LocalBusiness), o site, a página, a trilha de navegação e, na página de contato, as perguntas frequentes.
 * Só dados confirmados (AGENTS.md §5): nome, endereço, telefone, coordenadas, Instagram, perfil no Google,
 * 6 suítes, 24 hóspedes e as comodidades listadas em content.seo. Sem preço, avaliações, estrelas ou horários.
 */

const origin = siteConfig.siteUrl || siteOrigin;
const businessId = `${origin}/#casa`;
const websiteId = `${origin}/#site`;
const absolute = (path: string) => `${origin}${path}`;

/** Label of a page in the site menu (content.menu.primary), used as the breadcrumb name. */
function pageLabel(content: Content, page: PageKey): string {
  const href = `/${slugs.pt[page]}`;
  const legal = page === "privacy" ? content.privacyPage.title : page === "terms" ? content.termsPage.title : null;
  return legal ?? content.menu.primary.find((item) => item.href === href)?.label ?? siteConfig.name;
}

function business(locale: Locale, content: Content) {
  const { latitude, longitude } = siteConfig.coordinates;
  const sameAs = [instagram?.href, googleProfile].filter(Boolean);
  return {
    "@type": "LodgingBusiness",
    "@id": businessId,
    name: siteConfig.name,
    description: content.metadata.description,
    slogan: content.suitesPage.statement.title,
    url: absolute(pathFor(locale, "home")),
    image: (["home", "suites", "environments", "experiences"] as const).map((page) => `${origin}${shareImageUrl(page)}`),
    logo: `${origin}/icon.png`,
    telephone: siteConfig.phone.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: "Acaraú",
      addressRegion: "CE",
      addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude, longitude },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
    containedInPlace: {
      "@type": "Place",
      name: content.seo.beach,
      containedInPlace: { "@type": "City", name: "Acaraú", containedInPlace: { "@type": "State", name: "Ceará" } },
    },
    areaServed: [{ "@type": "Place", name: content.seo.region }, { "@type": "City", name: "Acaraú" }],
    numberOfRooms: 6,
    maximumAttendeeCapacity: 24,
    amenityFeature: content.seo.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    contactPoint: { "@type": "ContactPoint", telephone: siteConfig.phone.e164, contactType: "reservations" },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: origin,
    inLanguage: locales.map((code) => localeMeta[code].htmlLang),
    publisher: { "@id": businessId },
  };
}

export function structuredData(locale: Locale, content: Content, page: PageKey, meta: { title: string; description: string }) {
  const url = absolute(pathFor(locale, page));
  const home = absolute(pathFor(locale, "home"));
  const graph: Record<string, unknown>[] = [
    business(locale, content),
    website(),
    {
      "@type": page === "about" ? "AboutPage" : page === "contact" ? "ContactPage" : "WebPage",
      "@id": `${url}#page`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: localeMeta[locale].htmlLang,
      isPartOf: { "@id": websiteId },
      about: { "@id": businessId },
      ...(page === "privacy" || page === "terms" ? { dateModified: siteConfig.legal.updatedAt } : {}),
      primaryImageOfPage: { "@type": "ImageObject", url: `${origin}${shareImageUrl(page)}`, width: 1200, height: 630 },
      ...(page === "home" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    },
  ];
  if (page !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteConfig.name, item: home },
        { "@type": "ListItem", position: 2, name: pageLabel(content, page), item: url },
      ],
    });
  }
  if (page === "suites") {
    // GEO (15/12/2026): as seis suítes são iguais, então um único modelo de suíte com as comodidades da página.
    graph.push({
      "@type": "Suite",
      "@id": `${url}#suite`,
      name: content.suitesPage.intro.title,
      description: content.suitesPage.metadata.description,
      url,
      containedInPlace: { "@id": businessId },
      bed: { "@type": "BedDetails", typeOfBed: content.suitesPage.amenities.items.find((item) => item.icon === "bed")?.label },
      amenityFeature: content.suitesPage.amenities.items
        .filter((item) => item.icon !== "suites" && item.icon !== "bed")
        .map((item) => ({ "@type": "LocationFeatureSpecification", name: item.label, value: true })),
    });
  }
  // As perguntas aparecem na home e no contato (mesma FaqSection), então as duas páginas descrevem o FAQPage.
  if (page === "home" || page === "contact") {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: localeMeta[locale].htmlLang,
      // Só as perguntas que a página mostra: 7 na home, todas no contato.
      mainEntity: content.faq.items.filter((item) => page === "contact" || item.home).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
