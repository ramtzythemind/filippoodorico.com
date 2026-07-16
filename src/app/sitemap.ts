import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL, altLanguages } from "@/i18n/config";

const PATHS = ["", "/chi-sono", "/portfolio", "/disponibilita", "/contatti"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      lastModified: new Date(),
      changeFrequency: (path === "/disponibilita" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1 : 0.7,
      alternates: { languages: altLanguages(path) },
    }))
  );
}
