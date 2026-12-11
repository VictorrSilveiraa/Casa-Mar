import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const output = resolve(import.meta.dirname, "../docs/screenshots");
const baseUrl = process.env.BASE_URL ?? process.argv[2] ?? "http://localhost:3000";
await mkdir(output, { recursive: true });
// Software WebGL so the MapLibre map can render in headless runs.
const browser = await chromium.launch({ headless: true, args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
const glNoise = /GL Driver Message|GPU stall due to ReadPixels/;
const widths = [360, 375, 390, 430, 768, 1024, 1440, 1920];
const problems = [];
const introDone = (page) => page.waitForFunction(() => document.documentElement.dataset.intro === "done", null, { timeout: 4500 });
/** Scroll through the whole page like a reader so every one-shot reveal fires. */
const sweep = async (page) => {
  const { total, step } = await page.evaluate(() => ({ total: document.documentElement.scrollHeight, step: Math.round(window.innerHeight * 0.6) }));
  for (let y = 0; y <= total; y += step) { await page.evaluate((top) => window.scrollTo(0, top), y); await page.waitForTimeout(110); }
  await page.waitForTimeout(1600);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
};

for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const consoleProblems = [];
  page.on("console", (msg) => { if (["error", "warning"].includes(msg.type()) && !glNoise.test(msg.text())) consoleProblems.push(`${msg.type()}: ${msg.text()}`); });
  page.on("pageerror", (error) => consoleProblems.push(`pageerror: ${error.message}`));
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await introDone(page);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll("img"));
    imgs.forEach((img) => { img.loading = "eager"; });
    await Promise.all(imgs.map((img) => img.decode().catch(() => {})));
  });
  const size = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, inner: window.innerWidth }));
  if (size.scroll > size.inner) problems.push(`${width}px overflow ${size.scroll - size.inner}px`);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("#reservas").count(), 0, "Booking bar must stay removed");
  assert.equal(await page.locator('input[type="date"]').count(), 0);
  assert.equal(await page.getByText("Consultar", { exact: true }).count(), 0, "Mobile sticky CTA must stay removed");
  // Reservas abrem o WhatsApp desde 10/12/2026 (número confirmado em lib/site.config.ts).
  assert.match(await page.locator("header [data-reserve]").first().getAttribute("href"), /^https:\/\/wa\.me\/\d+/);
  // Header (02/12/2026): MENU at the left, logo in the centre, Reservar at the right, at every width.
  const headerLayout = await page.evaluate(() => {
    const box = (selector) => document.querySelector(selector)?.getBoundingClientRect();
    const toggle = box('header button[aria-controls="site-menu"]');
    const logo = box('header a[aria-label="Casa Praiamar — voltar ao início"]');
    const reserve = box("header [data-reserve][class]");
    const bar = box("header");
    if (!toggle || !logo || !reserve || !bar) throw new Error("Header parts missing");
    return {
      order: toggle.right <= logo.left && logo.right <= reserve.left,
      centred: Math.abs(logo.left + logo.width / 2 - (bar.left + bar.width / 2)) <= 2,
      inline: document.querySelectorAll('header nav[aria-label="Navegação principal"]').length,
      menuText: document.querySelector('header button[aria-controls="site-menu"]')?.textContent,
    };
  });
  assert.deepEqual(headerLayout, { order: true, centred: true, inline: 0, menuText: "MenuFechar" }, String(width) + "px header: MENU left, logo centred, Reservar right");
  const headerLogo = page.locator('header a[aria-label="Casa Praiamar — voltar ao início"] img');
  assert.equal(await headerLogo.getAttribute("alt"), "");
  assert.match(await headerLogo.getAttribute("src") ?? "", /\/brand\/praiamar-transparent\.webp$/);
  const transparentLogoSize = await headerLogo.evaluate((image) => {
    const rect = image.getBoundingClientRect();
    return { width: rect.width, height: rect.height };
  });
  assert.ok(transparentLogoSize.width > 0 && transparentLogoSize.height > 0, "Transparent header logo must render");
  await page.evaluate(() => window.scrollTo(0, 80));
  await page.waitForFunction(() => document.querySelector('header a[aria-label^="Casa Praiamar"] img')?.getAttribute("src")?.endsWith("/brand/praiamar-solid.webp") ?? false);
  assert.match(await headerLogo.getAttribute("src") ?? "", /\/brand\/praiamar-solid\.webp$/);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(() => document.querySelector('header a[aria-label^="Casa Praiamar"] img')?.getAttribute("src")?.endsWith("/brand/praiamar-transparent.webp") ?? false);
  assert.equal(await page.locator("#suites").count(), 1);
  assert.equal(await page.locator("#suites img:not(dialog img)").count(), 5);
  assert.equal(await page.locator("#suites h2").textContent(), "Nossas suítes");
  assert.equal(await page.locator('#suites [class*="eyebrow"]').count(), 0);
  assert.equal(await page.getByText("O prazer de descansar", { exact: false }).count(), 0);
  assert.equal(await page.getByText("O conforto de estar longe", { exact: false }).count(), 0);
  assert.equal(await page.locator('#suites a[href="/suites"]').count(), 1);
  const essenceLayout = await page.locator("#a-casa").evaluate((section) => {
    const image = section.querySelector("[data-essence-image]");
    const copy = section.querySelector("[data-essence-copy]");
    if (!image || !copy) throw new Error("Essence layout elements were not found.");
    const imageRect = image.getBoundingClientRect();
    const copyRect = copy.getBoundingClientRect();
    return {
      imageLeftOfCopy: imageRect.right <= copyRect.left,
      copyAboveImage: copyRect.bottom <= imageRect.top,
      centerDelta: Math.abs((imageRect.top + imageRect.height / 2) - (copyRect.top + copyRect.height / 2)),
    };
  });
  if (width > 767) {
    assert.equal(essenceLayout.imageLeftOfCopy, true, `${width}px essence image must sit left of its copy`);
    assert.ok(essenceLayout.centerDelta <= 40, `${width}px essence image and copy must remain vertically centered`);
  } else {
    assert.equal(essenceLayout.copyAboveImage, true, `${width}px essence copy must remain above its image on mobile`);
  }
  await page.locator("#suites [data-reveal='slide']").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector("#suites [data-reveal='slide']")?.dataset.visible === "true");
  await page.waitForTimeout(1300);
  const firstSuiteLeft = await page.locator("#suites article").first().evaluate((element) => element.getBoundingClientRect().left);
  await page.evaluate(() => window.scrollTo(0, 0));
  if (width > 900) assert.ok(Math.abs(firstSuiteLeft) <= 1, `${width}px first suite starts at x=${firstSuiteLeft}, expected x=0`);
  else assert.ok(firstSuiteLeft > 0, `${width}px first suite must retain its mobile gutter`);
  assert.equal(await page.locator("#diferenciais").count(), 1);
  assert.equal(await page.getByText("UM CONVITE PARA DESACELERAR", { exact: true }).count(), 0);
  assert.equal(await page.locator("#diferenciais img").count(), 1);
  assert.equal(await page.locator("#diferenciais [data-feature-item]").count(), 4);
  assert.equal(await page.locator('#diferenciais [class*="eyebrow"]').count(), 0);
  assert.equal(await page.locator("#ambientes").count(), 1);
  assert.equal(await page.locator('#ambientes [class*="eyebrow"]').count(), 0);
  assert.equal(await page.getByText("ESPAÇOS QUE INSPIRAM", { exact: true }).count(), 0);
  assert.equal(await page.getByText("Dos dias ensolarados às noites de conversas prolongadas, a Praiamar reúne espaços que convidam a estar junto e aproveitar cada instante.", { exact: true }).count(), 0);
  assert.equal(await page.locator("#ambientes [data-environment-item]").count(), 3);
  assert.deepEqual(await page.locator("#ambientes [data-environment-item] h3").allTextContents(), ["Piscina", "Cozinha gourmet", "Rooftop"]);
  assert.equal(await page.getByRole("link", { name: "Conheça todos os ambientes" }).getAttribute("href"), "/ambientes");
  if (width === 1440) {
    const environmentLayout = await page.evaluate(() => {
      const section = document.querySelector("#ambientes");
      const title = section?.querySelector("h2");
      const images = Array.from(section?.querySelectorAll("[data-environment-item] > div:first-child") ?? []);
      if (!title || images.length !== 3) throw new Error("Environment layout elements were not found.");
      const titleRect = title.getBoundingClientRect();
      return {
        titleCenter: titleRect.left + titleRect.width / 2,
        viewportCenter: (() => { const r = section.getBoundingClientRect(); return r.left + r.width / 2; })(),
        images: images.map((image) => {
          const rect = image.getBoundingClientRect();
          return { top: rect.top, width: rect.width, height: rect.height };
        }),
      };
    });
    assert.ok(Math.abs(environmentLayout.titleCenter - environmentLayout.viewportCenter) <= 1, "Environment title must be centered");
    assert.ok(Math.max(...environmentLayout.images.map(({ top }) => top)) - Math.min(...environmentLayout.images.map(({ top }) => top)) <= 1, "Environment images must share the same top edge");
    assert.ok(Math.max(...environmentLayout.images.map(({ width }) => width)) - Math.min(...environmentLayout.images.map(({ width }) => width)) <= 1, "Environment images must have equal widths");
    for (const image of environmentLayout.images) assert.ok(Math.abs(image.width / image.height - 0.75) <= 0.01, "Environment images must use a 3:4 ratio");
  }
  if (width === 1920) {
    const environmentSpacing = await page.evaluate(() => {
      const section = document.querySelector("#ambientes");
      const title = section?.querySelector("h2");
      const grid = section?.querySelector("[data-environment-item]")?.parentElement;
      const firstImage = section?.querySelector("[data-environment-item] > div:first-child");
      if (!title || !grid || !firstImage) throw new Error("Environment spacing elements were not found.");
      const titleRect = title.getBoundingClientRect();
      const gridRect = grid.getBoundingClientRect();
      const imageRect = firstImage.getBoundingClientRect();
      return { gridWidth: gridRect.width, titleToImage: imageRect.top - titleRect.bottom };
    });
    assert.ok(environmentSpacing.gridWidth >= 1600, `Environment content width is ${environmentSpacing.gridWidth}px, expected at least 1600px`);
    assert.ok(environmentSpacing.titleToImage <= 80, `Environment title-to-image gap is ${environmentSpacing.titleToImage}px, expected at most 80px`);
  }
  assert.equal(await page.locator("#hospitalidade").count(), 1);
  assert.equal(await page.locator('#hospitalidade [class*="eyebrow"]').count(), 0);
  assert.equal(await page.getByText("Mais tempo para estar presente.", { exact: false }).count(), 0);
  assert.equal(await page.locator("#hospitalidade").getByText(/Cozinheira|Camareira|Segurança noturna/).count(), 0);
  assert.equal(await page.getByText("SUA ESTADIA, COM TRANQUILIDADE", { exact: true }).count(), 0);
  assert.equal(await page.locator('#informacoes [class*="eyebrow"]').count(), 0);
  assert.equal(await page.getByText("O mar, o conforto e as pessoas que fazem tudo valer a pena.", { exact: true }).count(), 0);
  assert.equal(await page.getByText("Sua próxima boa lembrança pode começar aqui.", { exact: true }).count(), 1);
  assert.equal(await page.locator("#experiencias").count(), 1);
  assert.equal(await page.locator("#experiencias img:not(dialog img)").count(), 1);
  assert.equal(await page.locator("#experiencias h2").textContent(), "Experiências para viver sem pressa.");
  assert.equal(await page.locator('#experiencias a[href="/experiencias"]').textContent(), "Conheça nossas experiências");
  assert.equal(await page.getByText("A ARTE DE VIVER SEM PRESSA", { exact: true }).count(), 0);
  // Location (26/11/2026): title without eyebrow, nearby points, OpenFreeMap map centred on the house, and the "Como chegar" dialog.
  assert.equal(await page.locator('#localizacao [class*="eyebrow"]').count(), 0, "Location has no eyebrow (owner, 26/11/2026)");
  assert.equal(await page.locator("#location-title").textContent(), "Onde você vai ficar");
  assert.equal(await page.getByText("ARPOEIRAS, CEARÁ", { exact: true }).count(), 0);
  assert.equal(await page.locator("#localizacao [data-location-point]").count(), 4);
  assert.match(await page.locator("#localizacao [data-location-point]").first().textContent(), /Kite point.*10 m/);
  await page.locator("#localizacao").scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector("[data-location-map]")?.dataset.status === "ready", null, { timeout: 20000 });
  assert.equal(await page.locator("#localizacao .maplibregl-marker").count(), 1, "House marker must be on the map");
  const mapBox = await page.locator("#localizacao [data-location-map]").boundingBox();
  assert.ok(mapBox && mapBox.height >= 380, `Map is ${mapBox?.height}px tall`);
  const houseOffset = () => page.evaluate(() => {
    const frame = document.querySelector("[data-location-map]")?.getBoundingClientRect();
    const marker = document.querySelector("#localizacao .maplibregl-marker")?.getBoundingClientRect();
    if (!frame || !marker) throw new Error("Map frame or marker missing");
    return Math.hypot(marker.left + marker.width / 2 - (frame.left + frame.width / 2), marker.top + marker.height / 2 - (frame.top + frame.height / 2));
  });
  assert.ok(await houseOffset() <= 2, "The map must open centred on the house");
  const recenter = page.getByRole("button", { name: "Centralizar na casa" });
  assert.equal(await recenter.isEnabled(), true);
  await page.getByRole("button", { name: "Aproximar" }).click();
  await page.waitForTimeout(500);
  const dragBox = await page.locator("#localizacao [data-location-map]").boundingBox();
  if (!dragBox) throw new Error("Map frame lost its box");
  await page.mouse.move(dragBox.x + dragBox.width * 0.5, dragBox.y + dragBox.height * 0.7);
  await page.mouse.down();
  await page.mouse.move(dragBox.x + dragBox.width * 0.2, dragBox.y + dragBox.height * 0.45, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(400);
  assert.ok(await houseOffset() > 40, "Dragging must move the map away from the house");
  await recenter.click();
  await page.waitForTimeout(1400);
  assert.ok(await houseOffset() <= 2, "Centralizar must bring the house back to the centre");
  const directions = page.locator('#localizacao button[aria-haspopup="dialog"]');
  assert.equal(await directions.textContent(), "Como chegar");
  await directions.click();
  const directionsDialog = page.getByRole("dialog", { name: "Como chegar" });
  await directionsDialog.waitFor({ state: "visible" });
  const routeHrefs = await directionsDialog.locator("a").evaluateAll((links) => links.map((link) => [link.textContent?.trim(), link.getAttribute("href"), link.getAttribute("target")]));
  assert.deepEqual(routeHrefs, [
    ["Google Maps", "https://www.google.com/maps/dir/?api=1&destination=-2.830807950800169,-40.0895461188842", "_blank"],
    ["Waze", "https://waze.com/ul?ll=-2.830807950800169,-40.0895461188842&navigate=yes", "_blank"],
  ]);
  await page.keyboard.press("Escape");
  await directionsDialog.waitFor({ state: "hidden" });
  assert.equal(await directions.evaluate((button) => button === document.activeElement), true, "Focus must return to Como chegar");
  // Without a Geoapify key (/api/geo answers { configured: false }) the typed origin opens a Google Maps route.
  // Both are answered locally so the run stays offline and does not depend on .env.local.
  await page.route("**/api/geo/**", (route) => route.fulfill({ json: { configured: false } }));
  await context.route("https://www.google.com/maps/**", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "ok" }));
  const [routePopup] = await Promise.all([
    page.waitForEvent("popup"),
    (async () => { await page.getByRole("combobox", { name: "De onde você vem?" }).fill("Fortaleza, CE"); await page.keyboard.press("Enter"); })(),
  ]);
  await routePopup.waitForURL(/google\.com\/maps/);
  assert.equal(routePopup.url(), "https://www.google.com/maps/dir/?api=1&origin=Fortaleza%2C%20CE&destination=-2.830807950800169,-40.0895461188842");
  await routePopup.close();
  const finalSection = page.locator("main section:last-of-type");
  const finalImage = finalSection.locator("img");
  assert.match(await finalImage.getAttribute("src"), /final-jardim-espreguicadeiras-/);
  const finalTransition = await finalSection.evaluate((section) => {
    const footer = document.querySelector("#rodape");
    const scrim = section.querySelector("[aria-hidden='true']");
    if (!footer || !scrim) throw new Error("Final section transition elements were not found.");
    const sectionRect = section.getBoundingClientRect();
    const footerRect = footer.getBoundingClientRect();
    return {
      joinsFooter: Math.abs(sectionRect.bottom - footerRect.top) <= 1,
      gradient: getComputedStyle(scrim).backgroundImage,
    };
  });
  assert.equal(finalTransition.joinsFooter, true, "Final image and footer must meet without a layout gap");
  assert.match(finalTransition.gradient, /linear-gradient/i);
  const footerWordmark = page.locator("#rodape [data-footer-wordmark]");
  assert.equal(await footerWordmark.textContent(), "PRAIAMAR");
  assert.equal(await footerWordmark.getAttribute("href"), "/#topo");
  const footerLayout = await page.locator("#rodape").evaluate((footer) => {
    const wordmark = footer.querySelector("[data-footer-wordmark]");
    const wordmarkFrame = wordmark?.parentElement;
    const info = footer.querySelector("[data-footer-info]");
    const base = footer.querySelector("[data-footer-base]");
    if (!wordmark || !wordmarkFrame || !info || !base) throw new Error("Footer layout elements were not found.");
    const wordmarkRect = wordmark.getBoundingClientRect();
    const wordmarkFrameRect = wordmarkFrame.getBoundingClientRect();
    const wordmarkStyle = getComputedStyle(wordmark);
    const wordmarkFrameStyle = getComputedStyle(wordmarkFrame);
    const footerStyle = getComputedStyle(footer);
    return {
      hasCopyright: footer.textContent?.includes("©") ?? false,
      wordmarkContained: wordmarkRect.left >= -1 && wordmarkRect.right <= window.innerWidth + 1,
      wordmarkFrameGap: wordmarkFrameRect.top - base.getBoundingClientRect().bottom,
      wordmarkFamily: wordmarkStyle.fontFamily,
      wordmarkWeight: wordmarkStyle.fontWeight,
      wordmarkGradient: wordmarkStyle.backgroundImage,
      wordmarkLineHeightRatio: Number.parseFloat(wordmarkStyle.lineHeight) / Number.parseFloat(wordmarkStyle.fontSize),
      wordmarkFramePaddingTop: Number.parseFloat(wordmarkFrameStyle.paddingTop),
      footerPaddingTop: Number.parseFloat(footerStyle.paddingTop),
      infoColumns: getComputedStyle(info).gridTemplateColumns.split(" ").length,
    };
  });
  assert.equal(footerLayout.hasCopyright, false, "Footer must not show the copyright line above its wordmark");
  assert.equal(footerLayout.wordmarkContained, true, "Footer wordmark must remain inside the viewport");
  assert.ok(footerLayout.wordmarkFrameGap <= 48, "Footer wordmark must stay visually connected to the information above it");
  assert.ok(footerLayout.footerPaddingTop <= (width > 900 ? 44 : 56), "Footer information must stay visually connected to the image transition");
  assert.match(footerLayout.wordmarkFamily, /^newsreader300/i);
  assert.equal(footerLayout.wordmarkWeight, "300");
  assert.match(footerLayout.wordmarkGradient, /linear-gradient/i);
  assert.ok(footerLayout.wordmarkLineHeightRatio >= .85, "Footer wordmark needs enough line height to show the full letter tops");
  assert.ok(footerLayout.wordmarkFramePaddingTop >= 8, "Footer wordmark needs top breathing room inside its clipped frame");
  assert.equal(footerLayout.infoColumns, width > 900 ? 3 : 1);
  if (width === 1440) {
    await page.waitForFunction(() => document.querySelector("#rodape")?.getAttribute("data-motion") === "ready");
    assert.equal(await page.locator("#rodape").getAttribute("data-visible"), null);
    await page.locator("#rodape").scrollIntoViewIfNeeded();
    await page.locator("#rodape").waitFor({ state: "visible" });
    await page.waitForFunction(() => document.querySelector("#rodape")?.getAttribute("data-visible") === "true");
  }
  if (width === 1440) {
    const experienceLayout = await page.evaluate(() => {
      const section = document.querySelector("#experiencias");
      const image = section?.querySelector("img");
      const copy = section?.querySelector("h2")?.parentElement;
      if (!section || !image || !copy) throw new Error("Experience layout elements were not found.");
      const sectionRect = section.getBoundingClientRect();
      const imageRect = image.getBoundingClientRect();
      const copyRect = copy.getBoundingClientRect();
      return {
        sectionHeight: sectionRect.height,
        imageCoversSection: imageRect.top <= sectionRect.top + 1 && imageRect.bottom >= sectionRect.bottom - 1,
        copyOverImage: copyRect.left >= imageRect.left && copyRect.right <= imageRect.right && copyRect.top >= imageRect.top && copyRect.bottom <= imageRect.bottom,
      };
    });
    assert.ok(experienceLayout.sectionHeight >= 650, `Experience section height is ${experienceLayout.sectionHeight}px, expected at least 650px`);
    assert.equal(experienceLayout.imageCoversSection, true);
    assert.equal(experienceLayout.copyOverImage, true);
  }
  if (width === 390 || width === 1440) {
    const typography = await page.evaluate(() => {
      const read = (element) => {
        const style = getComputedStyle(element);
        return { family: style.fontFamily, size: style.fontSize, weight: style.fontWeight, lineHeight: style.lineHeight, letterSpacing: style.letterSpacing };
      };
      const h1 = document.querySelector("h1");
      const h2 = document.querySelector("#a-casa h2");
      const overline = document.querySelector('#topo [class*="eyebrow"]');
      const paragraph = document.querySelector('#a-casa [class*="paragraphs"] p');
      if (!h1 || !h2 || !overline || !paragraph) {
        throw new Error("Typography sample elements were not found.");
      }
      return {
        h1: read(h1),
        h2: read(h2),
        overline: read(overline),
        paragraph: read(paragraph),
      };
    });
    const mobile = width === 390;
    assert.match(typography.h1.family, /^newsreader300/i);
    // Fluid scale (docs/REGRAS-TIPOGRAFIA.md §2): reference values at 390px and 1440px.
    const near = (value, expected, label) => assert.ok(Math.abs(parseFloat(value) - expected) <= 0.5, `${label} is ${value}, expected ~${expected}px`);
    near(typography.h1.size, mobile ? 30 : 56, "h1");
    assert.equal(typography.h1.weight, "300");
    assert.match(typography.h2.family, /^newsreader300/i);
    near(typography.h2.size, mobile ? 36 : 50, "h2");
    assert.equal(typography.h2.weight, "300");
    assert.match(typography.paragraph.family, /^urbanist300/i);
    near(typography.paragraph.size, mobile ? 17 : 18, "body");
    assert.equal(typography.paragraph.weight, "300");
    assert.match(typography.overline.family, /^urbanist400/i);
    near(typography.overline.size, mobile ? 12 : 13, "overline");
    assert.equal(typography.overline.weight, "400");

    const boxedActions = await page.evaluate(() => {
      const selectors = [
        'header a[data-reserve][class]',
        '#a-casa a[href="/quem-somos"]',
        '#suites a[href="/suites"]',
        '#ambientes a[href="/ambientes"]',
        '#experiencias a[href="/experiencias"]',
        '#localizacao button[aria-haspopup="dialog"]',
        '#informacoes a[data-reserve]',
        'main section:last-of-type a[data-reserve]',
        '#rodape a[data-reserve][class]',
      ];
      return selectors.map((selector) => {
        const element = document.querySelector(selector);
        if (!element) throw new Error(`Boxed action was not found: ${selector}`);
        const style = getComputedStyle(element);
        return {
          selector,
          weight: style.fontWeight,
          transform: style.textTransform,
          align: style.textAlign,
          justify: style.justifyContent,
          hasArrow: element.textContent?.includes("↗") ?? false,
        };
      });
    });
    for (const action of boxedActions) {
      assert.equal(action.weight, "300", `${action.selector} must use font weight 300`);
      assert.equal(action.transform, "uppercase", `${action.selector} must render in uppercase`);
      assert.equal(action.align, "center", `${action.selector} must center its text`);
      assert.equal(action.justify, "center", `${action.selector} must center its contents`);
      assert.equal(action.hasArrow, false, `${action.selector} must not include a decorative arrow`);
    }
  }
  await sweep(page);
  assert.equal(await page.locator("[data-reveal]:not([data-visible])").count(), 0, `${width}px every reveal must fire after reading the page`);
  await page.screenshot({ path: resolve(output, `${width}.png`), fullPage: true, animations: "disabled" });
  if (width === 390 || width === 1440) await page.screenshot({ path: resolve(output, `${width}-hero.png`), animations: "disabled" });
  if (consoleProblems.length) problems.push(`${width}px console: ${consoleProblems.join(" | ")}`);
  console.log(`${width}px: screenshot, overflow=${size.scroll - size.inner}, console=${consoleProblems.length}${consoleProblems.length ? ` (${consoleProblems.join(" | ")})` : ""}`);
  await context.close();
}

const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
const page = await context.newPage();
const interactiveProblems = [];
page.on("console", (msg) => { if (["error", "warning"].includes(msg.type())) interactiveProblems.push(`${msg.type()}: ${msg.text()}`); });
page.on("pageerror", (error) => interactiveProblems.push(`pageerror: ${error.message}`));
await page.goto(baseUrl, { waitUntil: "networkidle" });
await introDone(page);
const reserveLinks = await page.locator("[data-reserve]").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
assert.ok(reserveLinks.length >= 5, "Header, menu, FAQ, final CTA and footer must share the reservation link");
assert.ok(reserveLinks.every((href) => href === "/#informacoes"), "Without a WhatsApp number every reservation link must lead to the FAQ");
await page.getByRole("button", { name: "Abrir menu" }).click();
assert.equal(await page.getByRole("button", { name: "Fechar menu" }).getAttribute("aria-expanded"), "true");
assert.equal(await page.locator("main").getAttribute("inert"), "");
await page.keyboard.press("Escape");
assert.equal(await page.getByRole("button", { name: "Abrir menu" }).getAttribute("aria-expanded"), "false");
assert.equal(await page.locator("main").getAttribute("inert"), null);
assert.equal(await page.locator(":focus").getAttribute("aria-label"), "Abrir menu");
// Menu panel (02/12/2026): big serif links, choosing one closes the menu and lands on the section.
await page.getByRole("button", { name: "Abrir menu" }).click();
const siteMenu = page.getByRole("dialog", { name: "Menu do site" });
await siteMenu.waitFor({ state: "visible" });
const menuLinks = await siteMenu.getByRole("navigation", { name: "Seções principais" }).getByRole("link").evaluateAll((links) => links.map((link) => [link.textContent, getComputedStyle(link).fontFamily.toLowerCase().includes("newsreader")]));
assert.deepEqual(menuLinks.map(([label]) => label), ["Quem somos", "Suítes", "Ambientes", "Experiências", "Localização"]);
assert.ok(menuLinks.every(([, serif]) => serif), "Main menu links use Newsreader");
assert.equal(await siteMenu.locator("img").count(), 2, "The open menu shows two photos of the house");
await page.waitForTimeout(1300);
await siteMenu.getByRole("link", { name: "Localização" }).click();
await page.waitForFunction(() => document.querySelector("header")?.dataset.menu === "closed", null, { timeout: 3000 });
await page.waitForTimeout(900);
const locationTop = await page.locator("#localizacao").evaluate((section) => section.getBoundingClientRect().top);
assert.ok(Math.abs(locationTop) <= 120, `Menu link should land on the section (top=${locationTop})`);
assert.equal(await page.locator("main").getAttribute("inert"), null);
const suites = page.getByRole("region", { name: "Suítes da Casa Praiamar" });
await suites.getByRole("button", { name: "Próxima suíte" }).click();
await suites.getByText("02 / 05").waitFor({ state: "visible" });
await suites.getByRole("button", { name: "Suíte anterior" }).click();
await suites.getByText("01 / 05").waitFor({ state: "visible" });
await page.locator("details summary").first().focus();
await page.keyboard.press("Enter");
assert.equal(await page.locator("details").first().getAttribute("open"), "");
// 03–04/12/2026: suites, environments and experiences lead to their own pages (/suites, /ambientes); no home gallery dialog remains.
assert.deepEqual(interactiveProblems, []);
console.log("Reservation links, menu, FAQ and gallery interactions: PASS");
await context.close();

const desktopSuites = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const desktopSuitesPage = await desktopSuites.newPage();
await desktopSuitesPage.goto(baseUrl, { waitUntil: "networkidle" });
await introDone(desktopSuitesPage);
const desktopSuitesRegion = desktopSuitesPage.getByRole("region", { name: "Suítes da Casa Praiamar" });
const suitesNext = desktopSuitesRegion.getByRole("button", { name: "Próxima suíte" });
const suitesPrevious = desktopSuitesRegion.getByRole("button", { name: "Suíte anterior" });
// Stops are the distinct positions the arrows can reach (wide screens show the last photos together).
await desktopSuitesRegion.scrollIntoViewIfNeeded();
await desktopSuitesPage.waitForTimeout(1300);
const suiteStops = Number((await desktopSuitesRegion.locator('[class*="counter"]').textContent())?.trim().split("/")[1]);
assert.ok(suiteStops >= 3 && suiteStops <= 5, `Desktop suites expose ${suiteStops} stops`);
const assertSuiteStage = async (stage) => {
  await desktopSuitesPage.waitForTimeout(800);
  assert.equal((await desktopSuitesRegion.locator('[class*="counter"]').textContent())?.trim(), `${String(stage).padStart(2, "0")} / ${String(suiteStops).padStart(2, "0")}`);
  const progress = await desktopSuitesRegion.locator('[class*="progress"] > span').evaluate((bar) => {
    const track = bar.parentElement;
    if (!track) throw new Error("Suite progress track was not found.");
    return bar.getBoundingClientRect().width / track.getBoundingClientRect().width;
  });
  assert.ok(Math.abs(progress - stage / suiteStops) <= .01, `Suite progress is ${progress}, expected ${stage / suiteStops}`);
};
const trackLeft = () => desktopSuitesRegion.locator("[data-reveal='slide']").evaluate((track) => track.scrollLeft);
let previousLeft = await trackLeft();
for (let stage = 2; stage <= suiteStops; stage += 1) {
  await suitesNext.click();
  await assertSuiteStage(stage);
  const left = await trackLeft();
  assert.ok(left - previousLeft > 40, `Stop ${stage} must visibly advance the photos (moved ${left - previousLeft}px)`);
  previousLeft = left;
}
assert.equal(await suitesNext.isDisabled(), true);
for (let stage = suiteStops - 1; stage >= 1; stage -= 1) {
  await suitesPrevious.click();
  await assertSuiteStage(stage);
}
await desktopSuitesPage.waitForFunction(() => {
  const firstSuite = document.querySelector("#suites article");
  return firstSuite ? Math.abs(firstSuite.getBoundingClientRect().left) <= 1 : false;
});
assert.equal(await suitesPrevious.isDisabled(), true);
console.log("Desktop suites controls, count, progress and edge alignment: PASS");
await desktopSuites.close();

const reduced = await browser.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: "reduce" });
const reducedPage = await reduced.newPage();
const reducedStart = Date.now();
await reducedPage.goto(baseUrl);
await introDone(reducedPage);
assert.ok(Date.now() - reducedStart < 2500, "Reduced motion: the opening must be brief");
await sweep(reducedPage);
assert.equal(await reducedPage.locator("[data-reveal]:not([data-visible])").count(), 0);
assert.equal(await reducedPage.evaluate(() => [...document.querySelectorAll("[data-reveal], [data-reveal] > *")].filter((e) => getComputedStyle(e).transform !== "none").length), 0, "Reduced motion: reveals must not move anything");
assert.equal(await reducedPage.locator("h1").isVisible(), true);
assert.equal(await reducedPage.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");
assert.equal(await reducedPage.locator("#rodape").getAttribute("data-motion"), null);
assert.equal(await reducedPage.getByText("PRAIAMAR", { exact: true }).isVisible(), true);
await reduced.close();
const noJs = await browser.newContext({ viewport: { width: 390, height: 800 }, javaScriptEnabled: false });
const noJsPage = await noJs.newPage();
await noJsPage.goto(baseUrl);
assert.equal(await noJsPage.locator("[data-loader]").isVisible(), false, "Without JavaScript the opening must not appear");
assert.equal(await noJsPage.locator("#a-casa h2").isVisible(), true);
assert.equal(await noJsPage.getByText("Há lugares que nos fazem esquecer das horas.").isVisible(), true);
assert.equal(await noJsPage.locator("details summary").first().isVisible(), true);
assert.equal(await noJsPage.getByText("PRAIAMAR", { exact: true }).isVisible(), true);
await noJs.close();
console.log("Reduced motion and no-JavaScript content: PASS");

// Opening (loader), reveals and header behaviour
const motion = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const motionPage = await motion.newPage();
const motionErrors = [];
motionPage.on("pageerror", (error) => motionErrors.push(error.message));
let start = Date.now();
await motionPage.goto(baseUrl);
await motionPage.locator("[data-loader]").waitFor({ state: "visible", timeout: 1500 });
await introDone(motionPage);
const openingMs = Date.now() - start;
assert.ok(openingMs <= 3800, `Opening took ${openingMs}ms, expected at most 3800ms`);
assert.equal(await motionPage.locator("[data-loader]").count(), 0, "Loader must unmount after the opening");
assert.equal(await motionPage.locator("#ambientes [data-reveal='image'][data-visible]").count(), 0, "Below-the-fold reveals wait for the reader");
await motionPage.locator("#ambientes [data-reveal='image']").first().scrollIntoViewIfNeeded();
await motionPage.waitForTimeout(1200);
assert.equal(await motionPage.locator("#ambientes [data-reveal='image']").first().getAttribute("data-visible"), "true");
await motionPage.evaluate(() => window.scrollTo(0, 0)); await motionPage.waitForTimeout(300);
await motionPage.locator("#ambientes").scrollIntoViewIfNeeded(); await motionPage.waitForTimeout(300);
assert.equal(await motionPage.locator("#ambientes [data-reveal='image']").first().getAttribute("data-visible"), "true", "Reveals never replay");
// suite arrows scroll only the track: the page must not move even when the section is partly off screen
await motionPage.evaluate(() => { const section = document.querySelector("#suites"); window.scrollTo({ top: section.getBoundingClientRect().top + scrollY + 330, behavior: "instant" }); }); // photos partly above the fold (where scrollIntoView used to jump)
await motionPage.waitForTimeout(1400);
const beforeArrows = await motionPage.evaluate(() => Math.round(scrollY));
for (let i = 0; i < 3; i++) { await motionPage.evaluate(() => document.querySelector("#suites button[aria-label='Próxima suíte']").click()); await motionPage.waitForTimeout(700); }
assert.equal(await motionPage.evaluate(() => Math.round(scrollY)), beforeArrows, "Suite arrows must not scroll the page vertically");
// FAQ answers open without a late jump (spacing lives inside the animated box)
await motionPage.locator("#informacoes").scrollIntoViewIfNeeded(); await motionPage.waitForTimeout(800);
const faqGrowth = await motionPage.evaluate(async () => {
  const d = document.querySelector("#informacoes details"); const heights = []; d.querySelector("summary").click();
  const t0 = performance.now();
  await new Promise((done) => { const tick = () => { heights.push(d.getBoundingClientRect().height); if (performance.now() - t0 < 700) requestAnimationFrame(tick); else done(); }; requestAnimationFrame(tick); });
  d.querySelector("summary").click();
  return heights.slice(Math.floor(heights.length * 0.6)).map((h, i, all) => i ? h - all[i - 1] : 0);
});
assert.ok(Math.max(...faqGrowth) <= 2, "FAQ answer must not jump at the end of its opening");
// header hides while reading down, returns on scroll up and on keyboard focus
await motionPage.evaluate(() => window.scrollTo(0, 3000)); await motionPage.waitForTimeout(200);
await motionPage.evaluate(() => window.scrollTo(0, 3400)); await motionPage.waitForTimeout(300);
assert.equal(await motionPage.locator("header").getAttribute("data-hidden"), "true", "Header hides while scrolling down");
await motionPage.evaluate(() => window.scrollTo(0, 3150)); await motionPage.waitForTimeout(300);
assert.equal(await motionPage.locator("header").getAttribute("data-hidden"), null, "Header returns on scroll up");
await motionPage.evaluate(() => window.scrollTo(0, 3600)); await motionPage.waitForTimeout(300);
await motionPage.locator("header button[aria-controls=\"site-menu\"]").focus(); await motionPage.waitForTimeout(100);
assert.equal(await motionPage.locator("header").getAttribute("data-hidden"), null, "Header returns when focused from the keyboard");
// back/forward navigation skips the opening
await motionPage.goto(`${baseUrl}/pagina-inexistente`);
start = Date.now();
await motionPage.goBack();
await introDone(motionPage);
assert.ok(Date.now() - start < 1500, "Back navigation must not replay the opening");
assert.deepEqual(motionErrors, []);
await motion.close();
// Slow or failed hero image: the opening still leaves at its cap
const blocked = await browser.newContext({ viewport: { width: 390, height: 844 } });
const blockedPage = await blocked.newPage();
await blockedPage.route("**/media/hero-entardecer*", (route) => route.abort());
start = Date.now();
await blockedPage.goto(baseUrl);
await introDone(blockedPage);
assert.ok(Date.now() - start <= 3800, "Opening must leave at its cap when the hero photo fails");
await blocked.close();
// Desktop menu: panel unfolds from the top-left corner, the page behind dims, clicking the dimmed page closes it
const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const deskPage = await desk.newPage();
await deskPage.goto(baseUrl);
await introDone(deskPage);
await deskPage.getByRole("button", { name: "Abrir menu" }).click();
await deskPage.waitForTimeout(1400);
const panelBox = await deskPage.getByRole("dialog", { name: "Menu do site" }).boundingBox();
assert.ok(panelBox && panelBox.x === 0 && panelBox.width < 1440 * 0.7 && panelBox.width > 1440 * 0.5, `Desktop panel sits on the left (${panelBox?.width}px)`);
assert.equal(await deskPage.getByRole("button", { name: "Fechar menu" }).getAttribute("aria-expanded"), "true");
await deskPage.mouse.click(1300, 600);
await deskPage.waitForFunction(() => document.querySelector("header")?.dataset.menu === "closed", null, { timeout: 3000 });
assert.equal(await deskPage.locator(":focus").getAttribute("aria-label"), "Abrir menu", "Focus returns to MENU after closing");
await desk.close();
// Deep link to a section: opening runs, then the visitor lands on that section
const deep = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const deepPage = await deep.newPage();
await deepPage.goto(`${baseUrl}/#informacoes`);
await introDone(deepPage);
await deepPage.waitForTimeout(1500);
const faqTop = await deepPage.locator("#informacoes").evaluate((section) => section.getBoundingClientRect().top);
assert.ok(Math.abs(faqTop) <= 120, `Deep link should land on the FAQ (top=${faqTop})`);
assert.equal(await deepPage.locator("#informacoes h2").getAttribute("data-visible"), "true");
await deep.close();
console.log("Opening, reveals, header and deep links: PASS");

// Ambientes (04/12/2026): banner, index, five chapters in order, gallery filters and the full-screen viewer.
for (const width of [1440, 390]) {
  const env = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 } });
  const envPage = await env.newPage();
  const envErrors = [];
  envPage.on("pageerror", (error) => envErrors.push(error.message));
  envPage.on("console", (msg) => { if (msg.type() === "error") envErrors.push(msg.text()); });
  await envPage.goto(`${baseUrl}/ambientes`, { waitUntil: "networkidle" });
  await introDone(envPage);
  assert.equal(await envPage.locator("h1").count(), 1);
  assert.equal((await envPage.locator("h1").textContent())?.trim(), "Ambientes");
  const sectionIds = await envPage.locator("main > section[id]").evaluateAll((sections) => sections.map((section) => section.id));
  assert.deepEqual(sectionIds, ["topo", "apresentacao", "piscina", "cozinha-gourmet", "rooftop", "deck", "vista-mar", "galeria"]);
  const indexLinks = await envPage.getByRole("navigation", { name: "Ambientes da casa" }).getByRole("link").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  assert.deepEqual(indexLinks, ["#piscina", "#cozinha-gourmet", "#rooftop", "#deck", "#vista-mar"]);
  assert.match(await envPage.locator("#cozinha-gourmet").innerText(), /climatizad/i);
  // 05/12/2026 (owner): names and gallery title on one line, landscape photos only, no hairlines in the details.
  const envLayout = await envPage.evaluate(() => {
    const oneLine = (el) => el.getBoundingClientRect().height < parseFloat(getComputedStyle(el).fontSize) * 1.6;
    return {
      names: [...document.querySelectorAll("#apresentacao ol li a > span:nth-child(3)")].every(oneLine),
      gallery: oneLine(document.querySelector("#galeria-title")),
      portrait: [...document.querySelectorAll("[data-layout] [data-reveal='image'], [data-layout='framed'] [data-reveal='window']")].filter((box) => box.getBoundingClientRect().height > box.getBoundingClientRect().width).length,
      lines: [...document.querySelectorAll("[data-layout] ul li")].filter((li) => getComputedStyle(li, "::after").content !== "none" || getComputedStyle(li).borderTopWidth !== "0px").length,
    };
  });
  assert.deepEqual(envLayout, { names: true, gallery: true, portrait: 0, lines: 0 }, `Ambientes layout at ${width}px`);
  assert.equal(await envPage.locator('main img:not([alt]), main img[alt=""]').count(), 0, "Every photo has an alt text");
  await sweep(envPage);
  assert.equal(await envPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `${width}px /ambientes must not scroll sideways`);
  const gallery = envPage.locator("#galeria");
  await gallery.scrollIntoViewIfNeeded();
  assert.equal(await gallery.locator("[data-photo]").count(), 34);
  const rooftopFilter = gallery.getByRole("button", { name: /^Rooftop/ });
  await rooftopFilter.click();
  assert.equal(await rooftopFilter.getAttribute("aria-pressed"), "true");
  assert.equal(await gallery.locator("[data-photo]").count(), 5);
  await gallery.locator("[data-photo]").nth(1).click();
  const viewer = envPage.getByRole("dialog", { name: "Fotos dos ambientes" });
  await viewer.waitFor({ state: "visible" });
  if (width >= 900) assert.match(await viewer.textContent(), /02\D+05/);
  await envPage.keyboard.press("ArrowRight");
  if (width >= 900) assert.match(await viewer.textContent(), /03\D+05/);
  await envPage.keyboard.press("Escape");
  await viewer.waitFor({ state: "hidden" });
  await envPage.waitForTimeout(100);
  assert.equal(await envPage.locator(":focus").getAttribute("data-photo"), "rooftop4", "Focus returns to the photo last seen in the viewer");
  assert.deepEqual(envErrors, []);
  await env.close();
}
console.log("Ambientes page: chapters, index, gallery and viewer: PASS");

// Quem somos (07/12/2026): reached from "Conheça nossa casa"; banner, origin, three chapters in order, the line between them,
// principles, location and invitation; every photo has an alt text and nothing scrolls sideways.
{
  const start = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const startPage = await start.newPage();
  await startPage.goto(baseUrl);
  await introDone(startPage);
  await startPage.locator('#a-casa a[href="/quem-somos"]').click();
  await startPage.waitForURL("**/quem-somos");
  assert.equal(await startPage.locator("h1").count(), 1);
  await start.close();
}
for (const width of [1440, 390]) {
  const about = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 } });
  const aboutPage = await about.newPage();
  const aboutErrors = [];
  aboutPage.on("pageerror", (error) => aboutErrors.push(error.message));
  aboutPage.on("console", (msg) => { if (msg.type() === "error") aboutErrors.push(msg.text()); });
  await aboutPage.goto(`${baseUrl}/quem-somos`, { waitUntil: "networkidle" });
  await introDone(aboutPage);
  assert.equal(await aboutPage.locator("h1").count(), 1);
  assert.equal((await aboutPage.locator("h1").textContent())?.trim(), "Quem somos");
  const sectionIds = await aboutPage.locator("main > section[id]").evaluateAll((sections) => sections.map((section) => section.id));
  assert.deepEqual(sectionIds, ["topo", "apresentacao", "destino", "a-casa-por-dentro", "identidade", "principios", "localizacao"]);
  const headings = await aboutPage.locator("main h2").allTextContents();
  assert.deepEqual(headings.slice(0, 6), ["Arpoeiras já tinha tudo. Faltava a casa.", "O vento chega primeiro.", "Lá fora, o vento. Aqui, a calma.", "Luxo que fala baixo.", "Cearense até o último detalhe.", "Em que acreditamos."]);
  assert.equal(await aboutPage.locator('main img:not([alt]), main img[alt=""]').count(), 0, "Every photo has an alt text");
  assert.equal(await aboutPage.locator("#localizacao").count(), 1, "The location comes at the bottom");
  await sweep(aboutPage);
  assert.equal(await aboutPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `${width}px /quem-somos must not scroll sideways`);
  assert.deepEqual(aboutErrors, []);
  await about.close();
}
console.log("Quem somos page: link from the home, chapters, location and layout: PASS");

// Experiências (08/12/2026): reached from "Conheça nossas experiências"; banner, the idea, a day in four moments, at the table,
// together and the invitation; every photo has an alt text and nothing scrolls sideways.
{
  const start = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const startPage = await start.newPage();
  await startPage.goto(baseUrl);
  await introDone(startPage);
  await startPage.locator('#experiencias a[href="/experiencias"]').click();
  await startPage.waitForURL("**/experiencias");
  assert.equal(await startPage.locator("h1").count(), 1);
  await start.close();
}
for (const width of [1440, 390]) {
  const exp = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 } });
  const expPage = await exp.newPage();
  const expErrors = [];
  expPage.on("pageerror", (error) => expErrors.push(error.message));
  expPage.on("console", (msg) => { if (msg.type() === "error") expErrors.push(msg.text()); });
  await expPage.goto(`${baseUrl}/experiencias`, { waitUntil: "networkidle" });
  await introDone(expPage);
  assert.equal((await expPage.locator("h1").textContent())?.trim(), "Experiências");
  const sectionIds = await expPage.locator("main > section[id]").evaluateAll((sections) => sections.map((section) => section.id));
  assert.deepEqual(sectionIds, ["topo", "apresentacao", "um-dia", "a-mesa", "estar-juntos"]);
  assert.equal(await expPage.locator("#um-dia li h3").count(), 4, "A day in four moments");
  assert.equal(await expPage.locator('main img:not([alt]), main img[alt=""]').count(), 0, "Every photo has an alt text");
  assert.equal(await expPage.locator("main section:last-of-type a[data-reserve]").count(), 1, "The page closes with the invitation");
  await sweep(expPage);
  assert.equal(await expPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `${width}px /experiencias must not scroll sideways`);
  assert.deepEqual(expErrors, []);
  await exp.close();
}
console.log("Experiências page: link from the home, four parts and layout: PASS");

// Route search (Geoapify via /api/geo): without a key the server says "not configured"...
const geoProbe = await fetch(`${baseUrl}/api/geo/autocomplete?text=`).then((response) => response.json());
const geoConfigured = geoProbe.configured !== false;
const badRoute = await fetch(`${baseUrl}/api/geo/route?lat=abc&lon=1`);
assert.equal(badRoute.status, geoConfigured ? 400 : 200);
console.log(`Geoapify key on this server: ${geoConfigured ? "yes" : "no (fallback to Google Maps)"}`);
// ...and with a key the map suggests places, draws the route and shows its summary (answers mocked).
for (const width of [1440, 390]) {
  const geo = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 } });
  const geoPage = await geo.newPage();
  const geoErrors = [];
  geoPage.on("pageerror", (error) => geoErrors.push(error.message));
  await geoPage.route("**/api/geo/autocomplete**", (route) => route.fulfill({ json: { results: [
    { id: "a", label: "Acaraúbas, Ubajara, CE, Brasil", lat: -3.85, lon: -40.92 },
    { id: "b", label: "Acaraú, CE, Brasil", lat: -2.8856, lon: -40.1197 },
  ] } }));
  await geoPage.route("**/api/geo/route**", (route) => route.fulfill({ json: { distance: 171800, time: 8400, coordinates: [[-40.1197, -2.8856], [-40.1, -2.86], [-40.0895461188842, -2.830807950800169]] } }));
  await geoPage.goto(baseUrl, { waitUntil: "networkidle" });
  await introDone(geoPage);
  await geoPage.locator("#localizacao").scrollIntoViewIfNeeded();
  await geoPage.waitForFunction(() => document.querySelector("[data-location-map]")?.dataset.status === "ready", null, { timeout: 20000 });
  const search = geoPage.getByRole("combobox", { name: "De onde você vem?" });
  await search.click();
  await geoPage.mouse.move(1, 1);
  await search.pressSequentially("acarau", { delay: 30 });
  await geoPage.getByRole("option", { name: "Acaraú, CE, Brasil" }).waitFor();
  assert.equal(await search.getAttribute("aria-expanded"), "true");
  assert.equal(await geoPage.getByText("Powered by", { exact: false }).count(), 1, "Geoapify attribution must show with the suggestions");
  await geoPage.keyboard.press("ArrowDown");
  await geoPage.keyboard.press("ArrowDown");
  assert.match(await search.getAttribute("aria-activedescendant") ?? "", /-1$/);
  await geoPage.keyboard.press("Enter");
  const card = geoPage.locator("[data-route-card][data-state=ready]");
  await card.waitFor();
  assert.equal(await search.inputValue(), "Acaraú, CE, Brasil");
  assert.equal(await search.getAttribute("aria-expanded"), "false", "Picking a place must close the list");
  const cardText = await card.innerText();
  for (const expected of [/SAINDO DE/i, /Acaraú, CE, Brasil/, /171,8 km/, /2 h 20 min/]) assert.match(cardText, expected);
  assert.equal(await card.getByRole("link").count(), 0, "The route card stays minimal: no extra links");
  assert.equal(await geoPage.locator("#localizacao form[role=search] button[type=submit]").count(), 0, "The search bar has no arrow button");
  await geoPage.waitForTimeout(1300);
  const routeShown = await geoPage.evaluate(() => {
    const frame = document.querySelector("[data-location-map]")?.getBoundingClientRect();
    const dots = Array.from(document.querySelectorAll("#localizacao .maplibregl-marker")).map((marker) => marker.getBoundingClientRect());
    const midX = dots.reduce((sum, dot) => sum + dot.left + dot.width / 2, 0) / (dots.length || 1);
    return { markers: dots.length, inside: frame ? dots.every((dot) => dot.left >= frame.left && dot.right <= frame.right && dot.top >= frame.top && dot.bottom <= frame.bottom) : false, centred: frame ? Math.abs(midX - (frame.left + frame.width / 2)) <= frame.width * 0.12 : false };
  });
  assert.deepEqual(routeShown, { markers: 2, inside: true, centred: true }, "House and origin must both be framed, centred on the map");
  await card.getByRole("button", { name: "Limpar rota" }).click();
  await geoPage.locator("[data-route-card]").waitFor({ state: "detached" });
  assert.equal(await search.inputValue(), "");
  assert.equal(await geoPage.locator("#localizacao .maplibregl-marker").count(), 1, "Clearing removes the origin marker");
  assert.deepEqual(geoErrors, []);
  await geo.close();
}
console.log("Route search, drawing and summary: PASS");

await browser.close();
if (problems.length) { console.error(problems.join("\n")); process.exitCode = 1; }
