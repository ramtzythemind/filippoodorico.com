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
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://filippoodorico.vercel.app";

/** Mappa hreflang per una pagina, es. altLanguages("/chi-sono"). */
export function altLanguages(path: string): Record<string, string> {
  const entries = LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`]);
  return Object.fromEntries([...entries, ["x-default", `${SITE_URL}/it${path}`]]);
}
