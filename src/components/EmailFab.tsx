import { contactEmail, mailto, type Locale } from "@/lib/i18n";

/** Material 3 style floating action button: one click opens the visitor's mail app. */
export function EmailFab({ label, subject }: { label: string; subject: string }) {
  return (
    <a
      href={mailto(subject)}
      aria-label={`${label} — ${contactEmail}`}
      title={contactEmail}
      className="group fab-elevation fixed right-5 bottom-5 z-50 inline-flex h-14 items-center gap-3 rounded-2xl bg-gold-400 px-4 text-navy-950 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-gold-300 active:translate-y-0 active:scale-[0.97] sm:right-8 sm:bottom-8 sm:px-5"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="h-6 w-6 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.8 7 7.3 5.4a1.5 1.5 0 0 0 1.8 0L20.2 7" />
      </svg>
      <span className="hidden text-sm font-semibold tracking-wide sm:inline">{label}</span>
    </a>
  );
}

export function fabSubject(locale: Locale): string {
  return locale === "zh" ? "查詢：AI 落地實踐" : "Enquiry: AI implementation";
}
