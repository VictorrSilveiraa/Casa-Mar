import { autocomplete, geoapifyKey, geoJson, notConfigured } from "@/lib/geoapify.server";
import { defaultLocale, isLocale } from "@/lib/i18n/config";

/** GET /api/geo/autocomplete?text=…&lang=en — place suggestions for "De onde você vem?", named in the page's language. */
export async function GET(request: Request) {
  const key = geoapifyKey();
  if (!key) return notConfigured();
  const params = new URL(request.url).searchParams;
  const text = params.get("text")?.trim() ?? "";
  const lang = params.get("lang");
  if (text.length < 3 || text.length > 120) return geoJson({ results: [] });
  try {
    return geoJson({ results: await autocomplete(text, key, isLocale(lang) ? lang : defaultLocale) }, 200, "public, max-age=300, s-maxage=86400");
  } catch (error) {
    console.error("[geo] autocomplete failed", error);
    return geoJson({ error: "upstream" }, 502);
  }
}
