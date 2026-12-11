import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale } from "@/lib/i18n/config";
import { internalPath, parsePath, pathFor } from "@/lib/i18n/routes";

/**
 * Idiomas (11/12/2026). Every page lives in app/[lang]/… under its Portuguese folder name; this proxy maps the visible
 * address onto it:
 *   /            → /pt              /en          → /en
 *   /quem-somos  → /pt/quem-somos   /en/about    → /en/quem-somos
 * and redirects addresses that should not exist: /pt/… (Portuguese has no prefix) and /en/quem-somos (→ /en/about).
 * Anything else goes to the language's 404 (app/[lang]/[...rest]).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);

  // /pt and /pt/... → the same address without the prefix.
  if (segments[0] === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${segments.slice(1).join("/")}`;
    return NextResponse.redirect(url, 308);
  }

  const { locale, page, prefixed, legacy } = parsePath(pathname);

  if (page && legacy) {
    const url = request.nextUrl.clone();
    url.pathname = pathFor(locale, page);
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  if (page) url.pathname = internalPath(locale, page);
  else url.pathname = prefixed ? pathname : `/${defaultLocale}${pathname}`;
  return url.pathname === pathname ? NextResponse.next() : NextResponse.rewrite(url);
}

export const config = {
  // Pages only: not the API, Next's own files or anything with an extension (photos, fonts, robots.txt, icon.png).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
