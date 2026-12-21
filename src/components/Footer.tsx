import Link from "next/link";

import { LocaleSwitch } from "@/components/LocaleSwitch";
import type { Dictionary } from "@/content/zh";
import { contactEmail, href, mailto, type Locale } from "@/lib/i18n";

export function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <img
            src="/brand/logo-full-white.svg"
            alt={`${dict.meta.siteName} ${dict.meta.siteNameEn}`}
            width={286}
            height={100}
            className="h-14 w-auto"
          />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">{dict.footer.blurb}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
            {dict.footer.navTitle}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: href(locale), label: dict.nav.home },
              { href: href(locale, "/services"), label: dict.nav.services },
              { href: href(locale, "/tasko"), label: dict.nav.tasko },
              { href: href(locale, "/about"), label: dict.nav.about },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-slate-300 transition-colors hover:text-gold-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
            {dict.footer.contactTitle}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href={mailto(dict.cta.mailSubject)}
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-gold-300"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 text-gold-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m3.8 7 7.3 5.4a1.5 1.5 0 0 0 1.8 0L20.2 7" />
                </svg>
                {contactEmail}
              </a>
            </li>
            <li className="text-slate-400">{dict.footer.location}</li>
            <li>
              <LocaleSwitch
                locale={locale}
                label={dict.nav.switchTo}
                labelFor={locale === "zh" ? "en" : "zh-HK"}
                className="text-slate-300 transition-colors hover:text-gold-300"
              />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 pt-5 pb-24 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:pb-5">
          <p>
            © {year} {dict.meta.siteName} ({dict.meta.siteNameEn}). {dict.footer.rights}
          </p>
          <p>{dict.footer.productNote}</p>
        </div>
      </div>
    </footer>
  );
}
