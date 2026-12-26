import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shinec Gia Lai | Cụm Công Nghiệp Số 2 Đak Đoa – Hệ Sinh Thái Xanh & Tuần Hoàn",
  description:
    "Cụm công nghiệp số 2 Đak Đoa quy mô 75 ha do Công ty Cổ phần Shinec Gia Lai phát triển – cho thuê đất công nghiệp, nhà xưởng xây sẵn, đất dịch vụ, văn phòng & khu thương mại theo mô hình công nghiệp xanh và tuần hoàn.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="font-sans antialiased bg-white text-slate-900 selection:bg-emerald-200 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
