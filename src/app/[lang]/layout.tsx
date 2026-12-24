import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { EmailFab, fabSubject } from "@/components/EmailFab";
import { ReferenceFooter } from "@/components/ReferenceFooter";
import { ReferenceHeader } from "@/components/ReferenceHeader";
import { en } from "@/content/en";
import { zh } from "@/content/zh";
import { isLocale, locales, type Locale } from "@/lib/i18n";

const dictionaries = { zh, en };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale: Locale = lang;
  const dict = dictionaries[locale];

  return (
    <div className="v2-site flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-navy-950"
      >
        {locale === "zh" ? "跳至主要內容" : "Skip to content"}
      </a>
      <ReferenceHeader locale={locale} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <ReferenceFooter locale={locale} />
      <EmailFab label={dict.nav.contact} subject={fabSubject(locale)} />
    </div>
  );
}
