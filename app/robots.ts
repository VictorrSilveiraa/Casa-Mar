import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site.config";

/**
 * Robôs de busca e de IA (GEO, 15/12/2026, pedido do proprietário). O site inteiro é público, então todos podem ler;
 * os robôs das IAs que montam respostas e resumos (Google AI Overviews, ChatGPT, Claude, Perplexity, Copilot, Apple)
 * são citados por nome para deixar a permissão explícita. Só a API interna fica fora (não tem conteúdo).
 */
const aiCrawlers = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "meta-externalagent",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: aiCrawlers, allow: "/", disallow: "/api/" },
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    ...(siteConfig.siteUrl ? { sitemap: `${siteConfig.siteUrl}/sitemap.xml`, host: siteConfig.siteUrl } : {}),
  };
}
