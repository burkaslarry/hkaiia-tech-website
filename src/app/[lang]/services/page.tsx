import { permanentRedirect, notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";

export default async function Services({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  permanentRedirect(`/${lang}/solutions`);
}
