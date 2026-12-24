import type { Metadata } from "next";
import content from "@/content/site-v2.json";
import { alternateLanguages, siteUrl, type Locale } from "@/lib/i18n";

export const pageNames = ["home", "about", "solutions", "industries", "events", "contact"] as const;
export type PageName = (typeof pageNames)[number];
export const titles = {
  zh: ["首頁", "關於本會", "方案與產品", "適用行業", "活動與資源", "聯絡本會"],
  en: ["Home", "About", "Solutions", "Industries", "Events", "Contact"],
};

export function pageMetadata(locale: Locale, page: PageName): Metadata {
  const path = page === "home" ? "" : `/${page}`;
  return {
    title: `${titles[locale][pageNames.indexOf(page)]}｜${locale === "zh" ? "人工智能實踐協會" : "AI Implementation Association"}`,
    description: locale === "zh"
      ? "把時間留給人工智能不能取代的事。協助香港中小企以最低成本，將業務與流程交托人工智能。"
      : "Keep your time for what AI cannot replace. Helping Hong Kong SMEs adopt workflow automation, Tasko and practical AI training.",
    alternates: { canonical: `${siteUrl}/${locale}${path}`, languages: alternateLanguages(path) },
  };
}

export function ReferencePage({ locale, page }: { locale: Locale; page: PageName }) {
  // This is build-time imported HTML from the supplied design, never user input.
  return <div dangerouslySetInnerHTML={{ __html: content[locale][page] }} />;
}
