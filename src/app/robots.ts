import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/i18n/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // L'admin vive sotto /[lang]/admin, quindi va bloccato per ogni lingua.
      disallow: LOCALES.map((lang) => `/${lang}/admin`),
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
