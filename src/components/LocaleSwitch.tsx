"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, type Locale } from "@/lib/i18n";

function otherLocale(locale: Locale): Locale {
  return locales.find((candidate) => candidate !== locale) ?? locale;
}

/** Keeps the language switch on the current page instead of dropping to the home page. */
export function LocaleSwitch({
  locale,
  label,
  labelFor,
  className,
}: {
  locale: Locale;
  label: string;
  labelFor: string;
  className?: string;
}) {
  const pathname = usePathname();
  const target = otherLocale(locale);
  const segments = pathname.split("/");
  const isLocalised = segments[1] === locale;
  const rest = isLocalised ? segments.slice(2).join("/") : segments.slice(1).join("/");
  const href = `/${target}${rest ? `/${rest}` : ""}`;

  return (
    <Link href={href} hrefLang={labelFor} aria-label={label} className={className}>
      {label}
    </Link>
  );
}
