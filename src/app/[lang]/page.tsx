import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/CtaBand";
import { Section, SectionHeading } from "@/components/Section";
import { en } from "@/content/en";
import { zh } from "@/content/zh";
import { alternateLanguages, href, isLocale, mailto, siteUrl, type Locale } from "@/lib/i18n";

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
    title: { absolute: `${dict.meta.siteName} ${dict.meta.shortName}｜${dict.meta.tagline}` },
    description: dict.meta.description,
    alternates: { canonical: `${siteUrl}/${lang}`, languages: alternateLanguages() },
  };
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = dictionaries[locale];
  const t = dict.home;

  const serviceCards = dict.services.items.map((item) => ({
    number: item.number,
    title: item.title,
    tagline: item.tagline,
    body: item.body,
  }));

  return (
    <>
      <section className="hero-glow relative overflow-hidden border-b border-white/10">
        <div className="container-page relative py-24 sm:py-32 lg:py-36">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
                {t.hero.eyebrow}
              </p>
              <h1 className="gold-gradient-text mt-5 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                {t.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-pretty text-white sm:text-2xl">
                {t.hero.subtitle}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-slate-300 sm:text-lg">
                {t.hero.body}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={mailto(dict.cta.mailSubject)}
                  className="rounded-full bg-gold-400 px-6 py-3 text-base font-medium text-navy-950 transition-colors hover:bg-gold-300"
                >
                  {dict.cta.primary}
                </a>
                <Link
                  href={href(locale, "/services")}
                  className="rounded-full border border-white/20 px-6 py-3 text-base font-medium text-white transition-colors hover:border-gold-400 hover:text-gold-300"
                >
                  {dict.nav.services}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/10 bg-navy-900/70 p-7 backdrop-blur-sm">
                <div className="brush-rule" aria-hidden />
                <ul className="mt-6 space-y-4">
                  {t.hero.proof.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-slate-200">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section tone="raised">
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} body={t.why.body} />
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.stats.map((stat) => (
            <div key={stat.label} className="bg-navy-900 p-7">
              <dd className="text-4xl font-bold tracking-tight text-gold-300 sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-3 text-sm leading-relaxed text-slate-300">{stat.label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-slate-500">{t.why.source}</p>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} body={t.services.body} />
        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {serviceCards.map((service) => (
            <Link
              key={service.number}
              href={href(locale, `/services#${dict.services.items.find((i) => i.number === service.number)?.id}`)}
              className="group flex flex-col rounded-2xl border border-white/10 bg-navy-900/60 p-7 transition-colors hover:border-gold-400/60"
            >
              <span className="text-sm font-semibold tracking-[0.18em] text-gold-400">
                {service.number}
              </span>
              <h3 className="mt-4 text-xl font-bold text-white group-hover:text-gold-300">
                {service.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-slate-200">{service.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{service.body}</p>
            </Link>
          ))}
          <Link
            href={href(locale, "/tasko")}
            className="group flex flex-col rounded-2xl border border-gold-400/50 bg-gradient-to-b from-navy-800 to-navy-900 p-7 transition-colors hover:border-gold-300"
          >
            <span className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
              {t.services.taskoLabel}
            </span>
            <h3 className="mt-4 text-xl font-bold text-white">{t.services.taskoTitle}</h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">{t.services.taskoBody}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-300">
              {t.services.taskoCta}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          eyebrow={t.threeR.eyebrow}
          title={t.threeR.title}
          body={t.threeR.body}
          align="center"
        />
        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.threeR.items.map((item, index) => (
            <li
              key={item.key}
              className="relative rounded-2xl border border-white/10 bg-navy-950/60 p-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-sm text-slate-500">0{index + 1}</span>
                <span className="text-xl font-bold tracking-[0.14em] text-gold-300">{item.key}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.founders.eyebrow} title={t.founders.title} body={t.founders.body} />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {dict.about.founders.items.map((founder) => (
            <article
              key={founder.name}
              className="rounded-2xl border border-white/10 bg-navy-900/60 p-7"
            >
              <h3 className="text-xl font-bold text-white">{founder.name}</h3>
              <p className="mt-1 text-sm text-gold-300">{founder.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{founder.bio}</p>
              {founder.stats.length > 0 ? (
                <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5">
                  {founder.stats.map((stat) => (
                    <div key={stat.label}>
                      <dd className="text-lg font-bold text-gold-300">{stat.value}</dd>
                      <dt className="text-xs text-slate-400">{stat.label}</dt>
                    </div>
                  ))}
                </dl>
              ) : null}
            </article>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href={href(locale, "/about")}
            className="inline-flex items-center gap-2 text-sm font-medium text-gold-300 hover:text-gold-400"
          >
            {t.founders.more}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </Section>

      <CtaBand dict={dict} locale={locale} />
    </>
  );
}
