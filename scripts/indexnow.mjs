/**
 * IndexNow (15/12/2026, pedido do proprietário): avisa Bing, Yandex e os outros buscadores do protocolo que as páginas
 * do site mudaram. Roda sozinho no GitHub depois de cada publicação de produção na Vercel
 * (.github/workflows/indexnow.yml) e pode ser rodado à mão: `npm run indexnow`.
 *
 * Lê a chave e o domínio de lib/site.config.ts, espera o arquivo da chave estar no ar, pega todas as páginas do
 * sitemap (6 páginas × 4 idiomas) e envia de uma vez. O Google não usa IndexNow; para ele vale o sitemap.
 */
import { readFile } from "node:fs/promises";

const config = await readFile(new URL("../lib/site.config.ts", import.meta.url), "utf8");
const key = config.match(/indexNowKey:\s*"([^"]+)"/)?.[1];
const siteUrl = process.env.SITE_URL || config.match(/siteUrl:\s*"([^"]+)"/)?.[1];
if (!key || !siteUrl) throw new Error("indexNowKey ou siteUrl ausente em lib/site.config.ts");

const host = new URL(siteUrl).host;
const keyLocation = `${siteUrl}/${key}.txt`;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// No GitHub, espera a Vercel publicar o commit enviado (/version.txt), por até ~15 minutos.
const expected = process.env.EXPECTED_COMMIT;
if (expected) {
  let published = "";
  for (let attempt = 1; attempt <= 30 && published !== expected; attempt += 1) {
    const response = await fetch(`${siteUrl}/version.txt?t=${Date.now()}`, { cache: "no-store" }).catch(() => null);
    published = response?.ok ? (await response.text()).trim() : "";
    if (published !== expected) {
      console.log(`Versão no ar: ${published.slice(0, 7) || "?"}; aguardando ${expected.slice(0, 7)} (tentativa ${attempt})…`);
      await sleep(30_000);
    }
  }
  if (published !== expected) throw new Error(`A Vercel não publicou ${expected.slice(0, 7)} a tempo`);
  console.log(`Versão ${expected.slice(0, 7)} no ar.`);
}

// O arquivo da chave precisa estar no ar: tenta por até ~5 minutos.
let keyLive = false;
for (let attempt = 1; attempt <= 10 && !keyLive; attempt += 1) {
  const response = await fetch(keyLocation, { cache: "no-store" }).catch(() => null);
  keyLive = Boolean(response?.ok) && (await response.text()).trim() === key;
  if (!keyLive) {
    console.log(`Chave ainda não está no ar (tentativa ${attempt}); aguardando…`);
    await sleep(30_000);
  }
}
if (!keyLive) throw new Error(`Arquivo da chave não encontrado em ${keyLocation}`);

const sitemap = await (await fetch(`${siteUrl}/sitemap.xml`, { cache: "no-store" })).text();
const urlList = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim()))]
  .filter((url) => new URL(url).host === host);
if (!urlList.length) throw new Error("Sitemap sem páginas");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});

// 200 = recebido; 202 = recebido, chave ainda em validação. Qualquer outro código é erro.
console.log(`IndexNow: ${response.status} ${response.statusText} — ${urlList.length} páginas enviadas`);
if (response.status !== 200 && response.status !== 202) {
  console.error(await response.text());
  process.exit(1);
}
