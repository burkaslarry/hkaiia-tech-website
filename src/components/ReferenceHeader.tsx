"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pageNames, titles } from "@/components/ReferencePage";
import { type Locale } from "@/lib/i18n";

export function ReferenceHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link className="brand" href={`/${locale}`} aria-label="人工智能實踐協會 — Home">
          <img src="/brand/logo-mark-white.svg" width="42" height="42" alt="" />
          <span className="brand-text">人工智能實踐協會<small>AI IMPLEMENTATION ASSOCIATION</small></span>
        </Link>
        <nav className="nav" aria-label={locale === "zh" ? "主要導覽" : "Main navigation"}>
          {pageNames.map((page, i) => {
            const path = `/${locale}${page === "home" ? "" : `/${page}`}`;
            return <Link key={page} href={path} className={pathname === path ? "active" : ""} aria-current={pathname === path ? "page" : undefined}>{titles[locale][i]}</Link>;
          })}
        </nav>
        <div className="lang" aria-label="Language">
          <Link href={`/zh${rest ? `/${rest}` : ""}`} hrefLang="zh-HK" className={locale === "zh" ? "active" : ""}>中</Link>
          <Link href={`/en${rest ? `/${rest}` : ""}`} hrefLang="en" className={locale === "en" ? "active" : ""}>EN</Link>
        </div>
      </div>
    </header>
  );
}
