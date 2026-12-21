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
    title: dict.tasko.metaTitle,
    description: dict.tasko.metaDescription,
    alternates: { canonical: `${siteUrl}/${lang}/tasko`, languages: alternateLanguages("/tasko") },
  };
}

export default async function TaskoPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = dictionaries[locale];
  const t = dict.tasko;

  return (
    <>
      <section className="hero-glow border-b border-white/10">
        <div className="container-page py-20 sm:py-28">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
            {t.hero.eyebrow}
          </p>
          <h1 className="gold-gradient-text mt-5 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {t.hero.title}
          </h1>
          <p className="mt-4 text-xl font-medium text-white sm:text-2xl">{t.hero.subtitle}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-slate-300 sm:text-lg">
            {t.hero.body}
          </p>
        </div>
      </section>

      <Section tone="raised">
        <SectionHeading eyebrow={t.features.eyebrow} title={t.features.title} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((item, index) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-navy-950/60 p-7"
            >
              <span className="text-sm font-semibold tracking-[0.18em] text-gold-400">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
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
              className="rounded-2xl border border-white/10 bg-navy-900/60 p-7"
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

      <Section tone="raised">
        <SectionHeading eyebrow={t.roles.eyebrow} title={t.roles.title} />
        <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-navy-800/70">
                {t.roles.columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-6 py-4 font-semibold tracking-wide text-gold-300"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {t.roles.rows.map((row) => (
                <tr key={row[0]} className="bg-navy-950/40 align-top">
                  <th scope="row" className="px-6 py-5 font-semibold whitespace-nowrap text-white">
                    {row[0]}
                  </th>
                  <td className="px-6 py-5 leading-relaxed text-slate-300">{row[1]}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-slate-300">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.handover.eyebrow} title={t.handover.title} body={t.handover.body} />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.handover.steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-gold-400 pt-5">
              <span className="text-sm font-semibold text-slate-500">0{index + 1}</span>
              <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="raised">
        <SectionHeading eyebrow={t.pricing.eyebrow} title={t.pricing.title} body={t.pricing.body} />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.pricing.plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-7 ${
                plan.featured
                  ? "border-gold-400 bg-gradient-to-b from-navy-800 to-navy-900"
                  : "border-white/10 bg-navy-950/60"
              }`}
            >
              <h3 className="text-lg font-bold text-white">{plan.name}</h3>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-gold-300">{plan.price}</span>
                <span className="text-sm text-slate-400">{plan.unit}</span>
              </p>
              <p className="mt-3 text-sm font-medium text-slate-200">{plan.quota}</p>
              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-slate-300">
                    <span aria-hidden className="text-gold-400">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-navy-950/40 p-7">
          <h3 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
            {t.pricing.addonsTitle}
          </h3>
          <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {t.pricing.addons.map(([name, price]) => (
              <div
                key={name}
                className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3"
              >
                <dt className="text-sm text-slate-300">{name}</dt>
                <dd className="text-sm font-medium whitespace-nowrap text-white">{price}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-5 text-xs text-slate-500">{t.pricing.note}</p>
      </Section>

      <Section>
        <SectionHeading eyebrow={t.proof.eyebrow} title={t.proof.title} body={t.proof.body} />
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.proof.stats.map((stat) => (
            <div key={stat.label} className="bg-navy-900 p-7">
              <dd className="text-4xl font-bold tracking-tight text-gold-300">{stat.value}</dd>
              <dt className="mt-3 text-sm leading-relaxed text-slate-300">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="raised">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <div className="mt-10 max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span
                  aria-hidden
                  className="shrink-0 text-gold-400 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand dict={dict} locale={locale} />
    </>
  );
}
