import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { dicts, htmlLang, isLocale, locales } from "@/lib/i18n";
import "../fonts";
import "../globals.css";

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
    <html lang={htmlLang[lang]}>
      <body>{children}</body>
    </html>
  );
}
