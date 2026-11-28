import type { Metadata } from "next";
import "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://colors.septem.me"),
  title: "COLORS · 世界的传统色",
  description: "中国、日本、韩国与欧美的传统色名与色值，一处看全。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hans">
      <body>{children}</body>
    </html>
  );
}
