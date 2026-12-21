import Link from "next/link";

import type { Dictionary } from "@/content/zh";
import { href, mailto, type Locale } from "@/lib/i18n";

export function CtaBand({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-navy-900">
      <div aria-hidden className="hero-glow absolute inset-0" />
      <div className="container-page relative py-20 sm:py-24">
        <div className="max-w-3xl">
          <div className="brush-rule" aria-hidden />
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
            {dict.cta.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-slate-300">{dict.cta.body}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={mailto(dict.cta.mailSubject)}
              className="rounded-full bg-gold-400 px-6 py-3 text-base font-medium text-navy-950 transition-colors hover:bg-gold-300"
            >
              {dict.cta.primary}
            </a>
            <Link
              href={href(locale, "/tasko")}
              className="rounded-full border border-white/20 px-6 py-3 text-base font-medium text-white transition-colors hover:border-gold-400 hover:text-gold-300"
            >
              {dict.cta.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
