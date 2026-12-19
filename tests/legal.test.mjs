import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("privacy policy and terms of use exist in the four languages", async () => {
  const routes = await read("../lib/i18n/routes.ts");
  assert.match(routes, /"privacy", "terms"\] as const/);
  for (const slug of ["politica-de-privacidade", "termos-de-uso", "privacy-policy", "terms-of-use", "politica-de-privacidad", "terminos-de-uso", "politique-de-confidentialite", "conditions-d-utilisation"]) {
    assert.ok(routes.includes(`"${slug}"`), slug);
  }
  for (const folder of ["politica-de-privacidade", "termos-de-uso"]) {
    assert.match(await read(`../app/[lang]/${folder}/page.tsx`), /<LegalDocument page=/, folder);
  }
  const content = await read("../lib/content.ts");
  assert.match(content, /privacyPage,\n  termsPage,/);
  for (const locale of ["en", "es", "fr"]) {
    const dictionary = await read(`../lib/i18n/content/${locale}.ts`);
    assert.match(dictionary, new RegExp(`privacyPage: ${locale}PrivacyPage`), locale);
    assert.match(dictionary, new RegExp(`termsPage: ${locale}TermsPage`), locale);
  }
});

test("footer legal bar: automatic year, both documents and the Køben credit", async () => {
  const footer = await read("../components/Footer.tsx");
  assert.match(footer, /useSyncExternalStore\(noSubscription, currentYear, \(\) => renderedYear\)/);
  assert.match(footer, /copy\.legal\.links\.map/);
  assert.match(footer, /DeveloperLogo/);
  assert.match(footer, /https:\/\/wa\.me\/\$\{developer\.whatsappNumber\}\?text=\$\{encodeURIComponent\(developer\.message\)\}/);
  assert.match(await read("../lib/site.config.ts"), /whatsappNumber: "5588996093878"/);
  const content = await read("../lib/content.ts");
  assert.match(content, /rights: "© \{year\} Casa Praiamar\. Todos os direitos reservados\."/);
  assert.match(content, /href: "\/politica-de-privacidade"/);
  assert.match(content, /href: "\/termos-de-uso"/);
  await read("../public/brand/koben.svg");
});

test("the privacy policy only describes what the site does and invents no company data", async () => {
  const legal = await read("../lib/legal.ts");
  assert.match(legal, /não usa cookies/);
  assert.match(legal, /Vercel/);
  assert.match(legal, /OpenFreeMap/);
  assert.match(legal, /Geoapify/);
  // The site really stores nothing in the browser.
  for (const file of ["../components/Footer.tsx", "../components/Header.tsx", "../components/IdleRefresh.tsx", "../components/LocationMap.tsx"]) {
    assert.doesNotMatch(await read(file), /localStorage|sessionStorage|document\.cookie/, file);
  }
  const config = await read("../lib/site.config.ts");
  assert.match(config, /legal: \{ updatedAt: "\d{4}-\d{2}-\d{2}", document: "[^"]*", email: "[^"]*" \}/);
});
