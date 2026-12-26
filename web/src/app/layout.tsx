import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shinec Gia Lai | Cụm công nghiệp số 2 Đak Đoa",
  description:
    "Cụm công nghiệp sinh thái, tuần hoàn và phát triển bền vững giữa cao nguyên Gia Lai — Bất động sản công nghiệp, nhà xưởng xây sẵn, đất dịch vụ, văn phòng & thương mại.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
