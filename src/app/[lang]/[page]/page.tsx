import { notFound } from "next/navigation";
import { ReferencePage, pageNames, pageMetadata, type PageName } from "@/components/ReferencePage";
import { isLocale } from "@/lib/i18n";

const pages = pageNames.filter((page) => page !== "home" && page !== "about");
export function generateStaticParams() {
  return pages.map((page) => ({ page }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; page: string }> }) {
  const { lang, page } = await params;
  return isLocale(lang) && pages.includes(page as typeof pages[number])
    ? pageMetadata(lang, page as PageName) : {};
}

export default async function Page({ params }: { params: Promise<{ lang: string; page: string }> }) {
  const { lang, page } = await params;
  if (!isLocale(lang) || !pages.includes(page as typeof pages[number])) notFound();
  return <ReferencePage locale={lang} page={page as PageName} />;
}
