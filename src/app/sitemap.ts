import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const nowIso = new Date().toISOString();

  return routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: nowIso,
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: {
        en: `${siteUrl}/en`,
        fr: `${siteUrl}/fr`,
      },
    },
  }));
}
