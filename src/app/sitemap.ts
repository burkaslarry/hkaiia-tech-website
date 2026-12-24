import type { MetadataRoute } from "next";

import { locales, siteUrl } from "@/lib/i18n";

const paths = ["", "/about", "/solutions", "/industries", "/events", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
  );
}
