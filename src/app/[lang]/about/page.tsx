import { notFound } from "next/navigation";
import { ReferencePage, pageMetadata } from "@/components/ReferencePage";
import { isLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata(lang, "about") : {};
}

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ReferencePage locale={lang} page="about" />;
}
