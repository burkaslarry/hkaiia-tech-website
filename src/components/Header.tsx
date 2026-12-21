import Link from "next/link";

import { LocaleSwitch } from "@/components/LocaleSwitch";
import type { Dictionary } from "@/content/zh";
import { contactEmail, href, mailto, type Locale } from "@/lib/i18n";

export function Header({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const links = [
    { href: href(locale), label: dict.nav.home },
    { href: href(locale, "/services"), label: dict.nav.services },
    { href: href(locale, "/tasko"), label: dict.nav.tasko },
    { href: href(locale, "/about"), label: dict.nav.about },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-950/85 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link href={href(locale)} className="flex items-center gap-3" aria-label={dict.meta.siteNameEn}>
          <img
            src="/brand/logo-mark-white.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-wide text-white sm:text-lg">
              {dict.meta.siteName}
            </span>
            <span className="hidden text-[11px] tracking-[0.18em] text-gold-300 uppercase sm:block">
              {dict.meta.siteNameEn}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 transition-colors hover:text-gold-300"
            >
              {link.label}
            </Link>
          ))}
          <LocaleSwitch
            locale={locale}
            label={dict.nav.switchTo}
            labelFor={locale === "zh" ? "en" : "zh-HK"}
            className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-gold-400 hover:text-gold-300"
          />
          <a
            href={mailto(dict.cta.mailSubject)}
            aria-label={`${dict.nav.contact} — ${contactEmail}`}
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-300"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0"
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
        </nav>

        <details className="group relative lg:hidden">
          <summary
            aria-label={dict.nav.openMenu}
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-md border border-white/15 text-slate-200 [&::-webkit-details-marker]:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-3 w-64 rounded-xl border border-white/10 bg-navy-900 p-3 shadow-2xl"
          >
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-md px-3 py-2.5 text-base text-slate-200 hover:bg-white/5 hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-2 space-y-1 border-t border-white/10 pt-3">
              <a
                href={mailto(dict.cta.mailSubject)}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gold-300 hover:bg-white/5"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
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
              <LocaleSwitch
                locale={locale}
                label={dict.nav.switchTo}
                labelFor={locale === "zh" ? "en" : "zh-HK"}
                className="block rounded-md px-3 py-2 text-sm text-slate-300 hover:text-gold-300"
              />
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
