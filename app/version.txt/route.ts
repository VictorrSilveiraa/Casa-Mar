/**
 * /version.txt (15/12/2026): commit publicado pela Vercel. A automação do IndexNow (.github/workflows/indexnow.yml)
 * espera este arquivo mostrar o commit enviado antes de avisar os buscadores, para não avisar antes de a versão nova estar no ar.
 */
export const dynamic = "force-static";

export function GET() {
  return new Response(process.env.VERCEL_GIT_COMMIT_SHA ?? "local", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
