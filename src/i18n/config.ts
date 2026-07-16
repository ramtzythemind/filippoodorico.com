export const LOCALES = ["it", "en", "de", "nl"] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Lang = "it";

/** Nomi nativi, usati nello switcher e nel popup di scelta lingua. */
export const LOCALE_NAMES: Record<Lang, string> = {
  it: "Italiano",
  en: "English",
  de: "Deutsch",
  nl: "Nederlands",
};

export function isLang(value: string | undefined | null): value is Lang {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://filippoodorico.com";

/** Mappa hreflang per una pagina, es. altLanguages("/chi-sono"). */
export function altLanguages(path: string): Record<string, string> {
  const entries = LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`]);
  return Object.fromEntries([...entries, ["x-default", `${SITE_URL}/it${path}`]]);
}

/** Canonical + hreflang per una pagina: Next non eredita il canonical del
 *  layout quando la pagina definisce `alternates`, quindi va sempre incluso. */
export function pageAlternates(lang: Lang, path: string) {
  return {
    canonical: `${SITE_URL}/${lang}${path}`,
    languages: altLanguages(path),
  };
}

export const OG_LOCALES: Record<Lang, string> = {
  it: "it_IT",
  en: "en_US",
  de: "de_DE",
  nl: "nl_NL",
};

/** Open Graph completo per una pagina: Next sostituisce in blocco l'oggetto
 *  `openGraph` del layout, quindi ogni pagina deve ridefinire tutti i campi. */
export function pageOpenGraph(lang: Lang, path: string, title: string, description: string) {
  return {
    type: "website" as const,
    siteName: "Filippo Odorico",
    locale: OG_LOCALES[lang],
    url: `${SITE_URL}/${lang}${path}`,
    title,
    description,
  };
}
