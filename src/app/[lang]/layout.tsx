import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LanguagePopup from "@/components/LanguagePopup";
import { LOCALES, SITE_URL, altLanguages, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const dict = getDict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.meta.siteTitle,
      template: "%s — Filippo Odorico",
    },
    description: dict.meta.siteDesc,
    alternates: {
      canonical: `${SITE_URL}/${lang}`,
      languages: altLanguages(""),
    },
    openGraph: {
      type: "website",
      locale: { it: "it_IT", en: "en_US", de: "de_DE", nl: "nl_NL" }[lang],
      url: `${SITE_URL}/${lang}`,
      siteName: "Filippo Odorico",
      title: dict.meta.siteTitle,
      description: dict.meta.siteDesc,
    },
  };
}

// Applica il tema salvato prima del primo paint per evitare flash
const themeInit = `
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (!t) t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Lang;
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <Header lang={lang} />
        <main>{children}</main>
        <Footer />
        <LanguagePopup lang={lang} />
        <Analytics />
      </body>
    </html>
  );
}
