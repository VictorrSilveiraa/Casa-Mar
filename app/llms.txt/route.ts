import { siteConfig } from "@/lib/site.config";
import { instagram, googleProfile } from "@/lib/contact";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { pathFor, pageKeys, type PageKey } from "@/lib/i18n/routes";
import { siteOrigin } from "@/lib/i18n/metadata";
import type { Content } from "@/lib/i18n/types";

/**
 * /llms.txt (GEO, 15/12/2026, pedido do proprietário): resumo em Markdown para assistentes de IA (ChatGPT, Claude,
 * Perplexity, Gemini) e para os resumos de IA da busca. Montado a partir de lib/content.ts e das traduções, então
 * nunca diz nada além do que o site diz (AGENTS.md §5): sem preço, avaliações, horários ou políticas.
 */
export const dynamic = "force-static";

const origin = siteConfig.siteUrl || siteOrigin;

function pageMeta(content: Content, page: PageKey) {
  const byPage = {
    home: content.metadata,
    about: content.aboutPage.metadata,
    suites: content.suitesPage.metadata,
    environments: content.environmentsPage.metadata,
    experiences: content.experiencesPage.metadata,
    contact: content.contactPage.metadata,
    privacy: content.privacyPage.metadata,
    terms: content.termsPage.metadata,
  } satisfies Record<PageKey, { title: string; description: string }>;
  return byPage[page];
}

/** Section headings per language for the summary (only pt and en get the full summary). */
const headings = {
  pt: { facts: "Fatos confirmados", suite: "Em cada suíte", faq: "Perguntas frequentes", pages: "Páginas", contact: "Contato e reservas", whatsapp: "WhatsApp e telefone", address: "Endereço", map: "Mapa" },
  en: { facts: "Confirmed facts", suite: "In every suite", faq: "Frequently asked questions", pages: "Pages", contact: "Contact and bookings", whatsapp: "WhatsApp and phone", address: "Address", map: "Map" },
} as const;

function summary(locale: "pt" | "en") {
  const content = dictionaries[locale];
  const h = headings[locale];
  const phone = locale === "pt" ? siteConfig.phone.display : siteConfig.phone.international;
  const { latitude, longitude } = siteConfig.coordinates;
  const lines = [
    `## ${localeMeta[locale].name}`,
    "",
    `> ${content.metadata.description}`,
    "",
    `### ${h.facts}`,
    "",
    ...content.suitesPage.stay.items.map((item) => `- **${item.term}:** ${item.text}`),
    `- ${content.seo.beach}, Acaraú, Ceará — ${content.seo.region}.`,
    "",
    `### ${h.suite}`,
    "",
    ...content.suitesPage.amenities.items.filter((item) => item.icon !== "suites").map((item) => `- ${item.label}`),
    "",
    `### ${h.faq}`,
    "",
    ...content.faq.items.flatMap((item) => [`**${item.question}**`, item.answer, ""]),
    `### ${h.pages}`,
    "",
    ...pageKeys.map((page) => {
      const meta = pageMeta(content, page);
      return `- [${meta.title}](${origin}${pathFor(locale, page)}): ${meta.description}`;
    }),
    "",
    `### ${h.contact}`,
    "",
    `- ${h.whatsapp}: ${phone} — https://wa.me/${siteConfig.whatsappNumber}`,
    `- ${h.address}: ${siteConfig.address.street}, ${siteConfig.address.locality}, Brasil`,
    `- ${h.map}: https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
    ...(instagram ? [`- Instagram: ${instagram.href}`] : []),
    ...(googleProfile ? [`- Google: ${googleProfile}`] : []),
    "",
  ];
  return lines.join("\n");
}

function otherLanguages() {
  const others = locales.filter((locale): locale is Exclude<Locale, "pt" | "en"> => locale !== "pt" && locale !== "en");
  return others
    .flatMap((locale) => {
      const content = dictionaries[locale];
      return [
        `## ${localeMeta[locale].name}`,
        "",
        `> ${content.metadata.description}`,
        "",
        ...pageKeys.map((page) => `- [${pageMeta(content, page).title}](${origin}${pathFor(locale, page)})`),
        "",
      ];
    })
    .join("\n");
}

export function GET() {
  const body = [
    `# ${siteConfig.name}`,
    "",
    `> ${dictionaries.pt.metadata.description}`,
    "",
    summary("pt"),
    summary("en"),
    otherLanguages(),
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
