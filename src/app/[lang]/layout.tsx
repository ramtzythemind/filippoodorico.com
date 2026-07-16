import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LanguagePopup from "@/components/LanguagePopup";
import { LOCALES, SITE_URL, pageAlternates, pageOpenGraph, type Lang } from "@/i18n/config";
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
    alternates: pageAlternates(lang, ""),
    openGraph: pageOpenGraph(lang, "", dict.meta.siteTitle, dict.meta.siteDesc),
    twitter: {
      card: "summary",
      title: dict.meta.siteTitle,
      description: dict.meta.siteDesc,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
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
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Filippo Odorico",
    jobTitle: "Sound Engineer & Light Designer",
    url: `${SITE_URL}/${lang}`,
    knowsLanguage: LOCALES,
  };
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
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
