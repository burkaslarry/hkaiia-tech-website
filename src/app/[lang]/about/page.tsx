import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/CtaBand";
import { Section, SectionHeading } from "@/components/Section";
import { en } from "@/content/en";
import { zh } from "@/content/zh";
import { alternateLanguages, isLocale, siteUrl, type Locale } from "@/lib/i18n";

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
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    alternates: { canonical: `${siteUrl}/${lang}/about`, languages: alternateLanguages("/about") },
  };
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = dictionaries[locale];
  const t = dict.about;

  return (
    <>
      <section className="hero-glow border-b border-white/10">
        <div className="container-page py-20 sm:py-28">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
            {t.hero.eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-3 text-lg tracking-[0.18em] text-gold-300 uppercase">{t.hero.subtitle}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-slate-300">
            {t.hero.body}
          </p>
        </div>
      </section>

      <Section tone="raised">
        <SectionHeading eyebrow={t.beliefs.eyebrow} title={t.beliefs.title} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.beliefs.items.map((item, index) => (
            <article key={item.title} className="border-t-2 border-gold-400 pt-5">
              <span className="text-sm font-semibold text-slate-500">0{index + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="founders">
        <SectionHeading eyebrow={t.founders.eyebrow} title={t.founders.title} body={t.founders.body} />
        <div className="mt-12 space-y-8">
          {t.founders.items.map((founder) => (
            <article
              key={founder.name}
              className="grid gap-8 rounded-2xl border border-white/10 bg-navy-900/60 p-7 sm:p-9 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold-400/60 bg-navy-800 text-lg font-bold text-gold-300"
                  >
                    {initials(founder.name)}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{founder.name}</h3>
                    <p className="text-xs tracking-wide text-slate-500">{founder.nameFull}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm font-medium text-gold-300">{founder.role}</p>
                <p className="mt-2 text-sm text-slate-400">{founder.headline}</p>
                {founder.stats.length > 0 ? (
                  <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-4 border-t border-white/10 pt-5">
                    {founder.stats.map((stat) => (
                      <div key={stat.label}>
                        <dd className="text-xl font-bold text-gold-300">{stat.value}</dd>
                        <dt className="text-xs text-slate-400">{stat.label}</dt>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>

              <div className="lg:col-span-8">
                <p className="text-base leading-relaxed text-pretty text-slate-200">{founder.bio}</p>
                <ul className="mt-5 space-y-3">
                  {founder.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <div className="max-w-3xl">
          <div className="brush-rule" aria-hidden />
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl">
            {t.responsibility.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-slate-700">
            {t.responsibility.body}
          </p>
        </div>
      </Section>

      <CtaBand dict={dict} locale={locale} />
    </>
  );
}
