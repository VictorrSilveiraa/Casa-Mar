import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("desktop reservation CTA uses the shared reservation link without a decorative arrow", async () => {
  const header = await readFile(new URL("../components/Header.tsx", import.meta.url), "utf8");

  assert.ok(header.includes('<ReserveLink className={styles.reserve} source="header" fill="invert">Reservar</ReserveLink>'));
});

test("reservation link opens WhatsApp only when a number is configured", async () => {
  const contact = await readFile(new URL("../lib/contact.ts", import.meta.url), "utf8");

  assert.ok(contact.includes("`https://wa.me/${siteConfig.whatsappNumber}`"));
  // Works from any page (03/12/2026): the FAQ lives on the home page.
  assert.ok(contact.includes('href: "/#informacoes"'));
});

test("booking bar and mobile sticky CTA are removed from the page", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(page, /BookingBar|StickyCTA|#reservas/);
});

test("suites page exists, is linked from the home suites section and lists the confirmed amenities", async () => {
  const page = await readFile(new URL("../app/suites/page.tsx", import.meta.url), "utf8");
  const showcase = await readFile(new URL("../components/SuitesShowcase.tsx", import.meta.url), "utf8");
  const content = await readFile(new URL("../lib/content.ts", import.meta.url), "utf8");

  assert.match(page, /export default function SuitesPage/);
  assert.ok(showcase.includes('<Link href="/suites"'));
  for (const amenity of ["Cama de casal", "Ar-condicionado", "Frigobar", "Wi-Fi", "Smart TV", "Vista para o mar"]) {
    assert.ok(content.includes(`label: "${amenity}"`), amenity);
  }
});

test("suites gallery offers Quarto and Banheiro, with the new room photo in fourth place", async () => {
  const content = await readFile(new URL("../lib/content.ts", import.meta.url), "utf8");
  const gallery = await readFile(new URL("../components/SuitesGallery.tsx", import.meta.url), "utf8");

  assert.ok(content.includes('label: "Quarto"') && content.includes('label: "Banheiro"'));
  const room = content.slice(content.indexOf('id: "quarto"'), content.indexOf('id: "banheiro"'));
  assert.deepEqual([...room.matchAll(/image: "([A-Za-z]+)"/g)].map((match) => match[1]), ["suiteBed", "suiteHammock", "suiteGlassDoor", "suiteRoom", "suiteDesk"]);
  for (const key of ["bathOverview", "bathSink", "bathDoor", "bathMirror"]) assert.ok(content.includes(`image: "${key}"`), key);
  assert.match(gallery, /role="tablist"/);
  assert.match(gallery, /<SuitesViewer/);
});
