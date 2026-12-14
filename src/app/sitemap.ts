import type { MetadataRoute } from "next";
import { MOROCCAN_CITIES } from "@/app/lib/cities";
import { ARTICLES } from "@/app/lib/articles";
import { SITE_URL, SUPPORTED_LOCALES } from "@/app/lib/site";

const STATIC_PATHS = [
  "", "/cities", "/weather-morocco", "/morocco-climate-guide",
  "/best-time-to-visit-morocco", "/pages/about", "/pages/contact",
  "/pages/faq", "/pages/editorial-policy", "/pages/privacy",
  "/pages/terms", "/pages/disclaimer", "/pages/cookies",
  "/widget-builder", "/radar", "/meteo-marine", "/qualite-air",
  "/actualites",
];

const COASTAL_SLUGS = [
  "casablanca", "tanger", "agadir", "essaouira", "imsouane",
  "dakhla", "mirleft", "rabat", "el-jadida", "safi", "nador", "al-hoceima",
];

const AQI_CITIES = [
  "casablanca", "rabat", "tanger", "marrakech", "fes",
  "meknes", "agadir", "oujda", "kenitra", "safi",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SUPPORTED_LOCALES) {
    const base = `${SITE_URL}/${locale}`;
    for (const path of STATIC_PATHS) entries.push({ url: `${base}${path}` });

    for (const city of MOROCCAN_CITIES) {
      entries.push({ url: `${base}/cities/${city.slug}` });
    }

    for (const slug of COASTAL_SLUGS) {
      entries.push({ url: `${base}/meteo-marine/${slug}` });
    }
    for (const slug of AQI_CITIES) {
      entries.push({ url: `${base}/qualite-air/${slug}` });
    }
    for (const article of ARTICLES) {
      entries.push({ url: `${base}/actualites/${article.slug}`, lastModified: article.date });
    }
  }

  return entries;
}
