import { getI18n } from "@/lib/i18n/server";
import type { PageKey } from "@/lib/i18n/routes";
import type { Content } from "@/lib/i18n/types";
import { structuredData } from "@/lib/structured-data";

/** Title and description of each page: the same texts as its metatags. */
const pageMeta = (content: Content, page: PageKey) => ({
  home: content.metadata,
  about: content.aboutPage.metadata,
  suites: content.suitesPage.metadata,
  environments: content.environmentsPage.metadata,
  experiences: content.experiencesPage.metadata,
  contact: content.contactPage.metadata,
  privacy: content.privacyPage.metadata,
  terms: content.termsPage.metadata,
})[page];

/** JSON-LD of one page (lib/structured-data.ts) in the language being rendered. `<` is escaped so text can never close the script. */
export async function StructuredData({ page }: { page: PageKey }) {
  const { locale, content } = await getI18n();
  const json = JSON.stringify(structuredData(locale, content, page, pageMeta(content, page))).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
