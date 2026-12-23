import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";
import { EXPIRED_PARAM, SESSION_COOKIE } from "@/lib/session-cookie";

function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && hasLocale(saved)) return saved;

  // Accept-Language: "kk-KZ,kk;q=0.9,ru;q=0.8" → first supported language wins.
  const header = request.headers.get("accept-language") ?? "";
  for (const part of header.split(",")) {
    const code = part.split(";")[0].trim().slice(0, 2).toLowerCase();
    if (hasLocale(code)) return code;
  }
  return defaultLocale;
}

/**
 * People with a session cookie skip the landing page and the login form: straight to the cabinet.
 * If the session turns out to be dead, the cabinet sends them to /login?expired=1, and the cookie is dropped here.
 */
function signedInRedirect(request: NextRequest): NextResponse | undefined {
  const [, lang, ...rest] = request.nextUrl.pathname.split("/");
  const page = rest.join("/");
  const url = request.nextUrl.clone();
  url.search = "";

  if (page === "login" && request.nextUrl.searchParams.has(EXPIRED_PARAM)) {
    const res = NextResponse.redirect(url);
    res.cookies.delete(SESSION_COOKIE);
    return res;
  }
  if ((page === "" || page === "login") && request.cookies.has(SESSION_COOKIE)) {
    url.pathname = `/${lang}/app`;
    return NextResponse.redirect(url);
  }
}

/** Sends /pricing to /ru/pricing (or /kk/pricing) based on the saved or browser language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasPrefix = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasPrefix) return signedInRedirect(request);

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API routes and files with an extension (favicon.ico, images).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
