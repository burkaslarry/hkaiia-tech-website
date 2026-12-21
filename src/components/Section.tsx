import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  tone = "base",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "base" | "raised" | "paper";
  id?: string;
}) {
  const toneClass =
    tone === "raised"
      ? "bg-navy-900"
      : tone === "paper"
        ? "bg-paper text-ink"
        : "bg-navy-950";

  return (
    <section id={id} className={`${toneClass} ${className}`}>
      <div className="container-page py-20 sm:py-28">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-3xl ${centered}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {body ? <p className="mt-4 text-lg leading-relaxed text-pretty opacity-80">{body}</p> : null}
    </div>
  );
}
