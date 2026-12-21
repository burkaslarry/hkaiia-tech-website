"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";

/** Next.js does not pass params to not-found.tsx, so the locale comes from the pathname. */
export default function NotFound() {
  const pathname = usePathname();
  const segment = pathname.split("/")[1] ?? "";
  const locale: Locale = isLocale(segment) ? segment : "zh";
  const zh = locale === "zh";

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
      <p className="text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">404</p>
      <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
        {zh ? "找不到這個頁面" : "Page not found"}
      </h1>
      <p className="mt-3 text-slate-400">
        {zh ? "這個連結可能已移動或不存在。" : "This link may have moved or no longer exists."}
      </p>
      <Link
        href={`/${locale}`}
        className="mt-8 rounded-full bg-gold-400 px-6 py-3 text-base font-medium text-navy-950 transition-colors hover:bg-gold-300"
      >
        {zh ? "返回首頁" : "Back to home"}
      </Link>
    </div>
  );
}
