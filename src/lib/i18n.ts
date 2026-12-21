export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aiiahk.tech";

export const contactEmail = "admin@aiiahk.tech";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function href(lang: Locale, path = ""): string {
  return `/${lang}${path}`;
}

export function mailto(subject: string, body = ""): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${contactEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

export function alternateLanguages(path = ""): Record<string, string> {
  return {
    "zh-HK": `${siteUrl}/zh${path}`,
    en: `${siteUrl}/en${path}`,
    "x-default": `${siteUrl}/zh${path}`,
  };
}
