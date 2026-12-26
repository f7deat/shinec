import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Shinec Gia Lai | Cụm công nghiệp số 2 Đak Đoa",
  description: "Cụm công nghiệp sinh thái giữa cao nguyên – Phát triển cùng thiên nhiên.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
