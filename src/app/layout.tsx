import { Inter, Noto_Sans_TC } from "next/font/google";
import type { ReactNode } from "react";

import { siteUrl } from "@/lib/i18n";

import "./globals.css";
import "./site-v2.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansTc = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-tc",
  display: "swap",
  preload: false,
});

export const metadata = {
  metadataBase: new URL(siteUrl),
};

const langScript = `try{var l=location.pathname.split('/')[1];document.documentElement.lang=l==='en'?'en':'zh-HK'}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-HK" className={`${inter.variable} ${notoSansTc.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
