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
