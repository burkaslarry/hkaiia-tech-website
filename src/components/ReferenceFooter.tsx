import Link from "next/link";
import { contactEmail, type Locale } from "@/lib/i18n";

export function ReferenceFooter({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return <footer className="site"><div className="wrap">
    <div className="foot-grid">
      <div className="foot-col">
        <img src="/brand/logo-full-white.svg" alt="人工智能實踐協會" width="200" height="70" className="mb-4 h-auto w-48" />
        <h4>{zh ? "人工智能實踐協會" : "AI Implementation Association"}</h4>
        <p className="max-w-lg">{zh ? "協助香港中小企以最低成本，將業務與流程交托人工智能。" : "Helping Hong Kong SMEs hand their operations and workflows to AI at the lowest cost."}</p>
      </div>
      <div className="foot-col"><h4>{zh ? "聯絡" : "Contact"}</h4>
        <p><a href="https://wa.me/85291059480" target="_blank" rel="noopener noreferrer">WhatsApp　9105 9480</a></p>
        <p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
        <p>{zh ? "尖沙咀星光行 533 室" : "Room 533, Star House, Tsim Sha Tsui"}</p>
      </div>
      <nav className="foot-col" aria-label="Footer"><h4>{zh ? "頁面" : "Pages"}</h4>
        <p><Link href={`/${locale}/about`}>{zh ? "關於本會" : "About"}</Link></p>
        <p><Link href={`/${locale}/solutions`}>{zh ? "方案與產品" : "Solutions"}</Link></p>
        <p><Link href={`/${locale}/contact`}>{zh ? "聯絡本會" : "Contact"}</Link></p>
      </nav>
    </div>
    <div className="foot-bottom">© {new Date().getFullYear()} {zh ? "人工智能實踐協會" : "AI Implementation Association"}</div>
  </div></footer>;
}
