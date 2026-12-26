import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700", "800"], variable: "--font-brand" });

export const metadata: Metadata = {
  title: "Shinec Gia Lai | Cụm công nghiệp số 2 Đak Đoa",
  description: "Cụm công nghiệp sinh thái giữa cao nguyên – Phát triển cùng thiên nhiên.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body className={beVietnam.variable}>{children}</body>
    </html>
  );
}
