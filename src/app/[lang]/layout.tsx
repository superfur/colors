import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_JP,
  Noto_Serif_KR,
  Noto_Serif_SC,
} from "next/font/google";
import { notFound } from "next/navigation";
import { dicts, htmlLang, isLocale, locales } from "@/lib/i18n";
import "../globals.css";

const latin = Cormorant_Garamond({
  variable: "--font-latin",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
// CJK 字体按 unicode-range 切片，浏览器只下载用到的片段
const sc = Noto_Serif_SC({ variable: "--font-sc", weight: "500", preload: false });
const jp = Noto_Serif_JP({ variable: "--font-jp", weight: "500", preload: false });
const kr = Noto_Serif_KR({ variable: "--font-kr", weight: "500", preload: false });

// 只有列出的语言和色卡存在，其余路径一律 404
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dicts[lang];
  return {
    metadataBase: new URL("https://colors.septem.me"),
    title: { default: `${t.title} · ${t.tagline}`, template: `%s · ${t.title}` },
    description: t.description,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html
      lang={htmlLang[lang]}
      className={`${latin.variable} ${sc.variable} ${jp.variable} ${kr.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
