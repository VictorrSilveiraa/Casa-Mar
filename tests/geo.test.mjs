import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("robots names the AI crawlers and keeps the whole site open", async () => {
  const robots = await read("../app/robots.ts");
  for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "Bingbot"]) {
    assert.ok(robots.includes(`"${bot}"`), bot);
  }
  assert.doesNotMatch(robots, /disallow: "\/"[,\s]/);
});

test("llms.txt is built from the site content, not written by hand", async () => {
  const route = await read("../app/llms.txt/route.ts");
  assert.match(route, /dictionaries\[locale\]/);
  assert.match(route, /content\.faq\.items/);
});

test("JSON-LD describes the FAQ on the home page and the suite model", async () => {
  const data = await read("../lib/structured-data.ts");
  assert.match(data, /page === "home" \|\| page === "contact"/);
  assert.match(data, /"@type": "Suite"/);
  assert.doesNotMatch(data, /aggregateRating|priceRange|checkinTime/);
});

test("FAQ: 12 questions on /contato, the 7 marked home: true on the home page, in every language", async () => {
  for (const file of ["../lib/content.ts", "../lib/i18n/content/en.ts", "../lib/i18n/content/es.ts", "../lib/i18n/content/fr.ts"]) {
    const source = await read(file);
    assert.equal((source.match(/\{ home: true, question:/g) ?? []).length, 7, file);
    assert.equal((source.match(/\{ home: false, question:/g) ?? []).length, 5, file);
  }
  assert.match(await read("../app/[lang]/contato/page.tsx"), /<FaqSection id="perguntas" source="contato" all \/>/);
});

test("IndexNow: key file matches the configured key and the workflow runs once each push to main is live", async () => {
  const config = await read("../lib/site.config.ts");
  const key = config.match(/indexNowKey:\s*"([0-9a-f]{32})"/)?.[1];
  assert.ok(key, "indexNowKey");
  assert.equal((await read(`../public/${key}.txt`)).trim(), key);
  const workflow = await read("../.github/workflows/indexnow.yml");
  assert.match(workflow, /push:\n    branches: \[main\]/);
  assert.match(workflow, /EXPECTED_COMMIT/);
  assert.match(workflow, /node scripts\/indexnow\.mjs/);
});
