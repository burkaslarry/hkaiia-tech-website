import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/CtaBand";
import { Section, SectionHeading } from "@/components/Section";
import { en } from "@/content/en";
import { zh } from "@/content/zh";
import { alternateLanguages, isLocale, mailto, siteUrl, type Locale } from "@/lib/i18n";

const dictionaries = { zh, en };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = dictionaries[lang];
  return {
    title: dict.services.metaTitle,
    description: dict.services.metaDescription,
    alternates: { canonical: `${siteUrl}/${lang}/services`, languages: alternateLanguages("/services") },
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = dictionaries[locale];
  const t = dict.services;
  const forWhoLabel = locale === "zh" ? "適合誰" : "Who it is for";
  const deliverablesLabel = locale === "zh" ? "交付甚麼" : "What you get";

  return (
    <>
      <section className="hero-glow border-b border-white/10">
        <div className="container-page py-20 sm:py-28">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
            {t.hero.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-slate-300">
            {t.hero.body}
          </p>
        </div>
      </section>

      {t.items.map((item, index) => (
        <Section key={item.id} id={item.id} tone={index % 2 === 0 ? "base" : "raised"}>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-sm font-semibold tracking-[0.18em] text-gold-400">
                {item.number}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">{item.title}</h2>
              <p className="mt-2 text-lg font-medium text-gold-300">{item.tagline}</p>
              <p className="mt-5 text-base leading-relaxed text-pretty text-slate-300">{item.body}</p>
              <a
                href={mailto(`${dict.cta.mailSubject} — ${item.title}`)}
                className="mt-7 inline-flex rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                {locale === "zh" ? `查詢${item.title}` : `Enquire about ${item.title}`}
              </a>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-navy-900/60 p-7">
                <h3 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
                  {forWhoLabel}
                </h3>
                <ul className="mt-4 space-y-3">
                  {item.forWho.map((entry) => (
                    <li key={entry} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-navy-900/60 p-7">
                <h3 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
                  {deliverablesLabel}
                </h3>
                <ul className="mt-4 space-y-3">
                  {item.deliverables.map((entry) => (
                    <li key={entry} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                      <span aria-hidden className="mt-0.5 shrink-0 text-gold-400">
                        ✓
                      </span>
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>
      ))}

      <Section tone="paper">
        <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {t.process.steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-gold-400 pt-5">
              <span className="text-sm font-semibold text-navy-700">0{index + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand dict={dict} locale={locale} />
    </>
  );
}
