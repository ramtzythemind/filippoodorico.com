import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://filippoodorico.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/chi-sono", "/portfolio", "/disponibilita", "/contatti"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/disponibilita" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
