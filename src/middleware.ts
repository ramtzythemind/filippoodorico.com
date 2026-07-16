import { NextRequest, NextResponse } from "next/server";
import { LOCALES, DEFAULT_LOCALE, isLang } from "@/i18n/config";

/**
 * Reindirizza gli URL senza prefisso lingua (es. "/" o "/portfolio")
 * verso la lingua giusta: prima il cookie scelto dall'utente,
 * poi la lingua del browser, altrimenti l'italiano.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const first = pathname.split("/")[1];
  if (isLang(first)) return NextResponse.next();

  const cookie = req.cookies.get("lang")?.value;
  let lang = isLang(cookie) ? cookie : null;

  if (!lang) {
    const accepted = (req.headers.get("accept-language") ?? "")
      .split(",")
      .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
    lang = accepted.find(isLang) ?? DEFAULT_LOCALE;
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // esclude asset statici (_next, file con estensione: immagini, sitemap.xml…)
  matcher: ["/((?!_next|.*\\..*).*)"],
};
