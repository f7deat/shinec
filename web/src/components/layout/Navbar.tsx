"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { shinecSeed } from "@/lib/public-data";

const navLinks = [
  { href: "#tam-nhin", label: "Tầm nhìn" },
  { href: "#ha-tang", label: "Hạ tầng xanh" },
  { href: "#bat-dong-san", label: "Quỹ đất & BĐS" },
  { href: "#quy-hoach", label: "Mặt bằng 3D" },
  { href: "/esg", label: "ESG", isRoute: true },
  { href: "#tin-tuc", label: "Tin tức" },
  { href: "#lien-he", label: "Liên hệ" },
];

export default function Navbar({
  onOpenQuote,
}: {
  onOpenQuote: (subject?: string) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-emerald-950/10 bg-white/85 shadow-[0_10px_35px_-12px_rgba(6,78,59,0.16)] backdrop-blur-xl"
          : "border-b border-white/10 bg-gradient-to-b from-[#022C22]/75 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-6">
        {/* Brand Logo */}
        <a
          href="#top"
          aria-label="Shinec Gia Lai - Cụm công nghiệp số 2 Đak Đoa"
          className={`flex shrink-0 items-center rounded-xl transition-all duration-300 ${
            scrolled ? "bg-transparent p-0" : "bg-white/95 px-2.5 py-1.5 shadow-sm"
          }`}
        >
          <Image
            src="/dakdoa-logo.png"
            alt="Đak Đoa Industrial Cluster - Shinec Gia Lai"
            width={2583}
            height={458}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[13px] font-semibold transition-colors ${
                  scrolled
                    ? "text-slate-700 hover:text-emerald-700"
                    : "text-white/90 hover:text-emerald-300"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className={`text-[13px] font-semibold transition-colors ${
                  scrolled
                    ? "text-slate-700 hover:text-emerald-700"
                    : "text-white/90 hover:text-emerald-300"
                }`}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={shinecSeed.company.hotlinePrimaryHref}
            className={`hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all xl:inline-flex ${
              scrolled
                ? "bg-emerald-50 text-emerald-900 hover:bg-emerald-600 hover:text-white"
                : "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
            }`}
          >
            <Phone size={14} />
            <span className="tabular-nums">{shinecSeed.company.hotlinePrimary}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenQuote("Nhận báo giá Cụm công nghiệp số 2 Đak Đoa")}
            className={`hidden items-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition-all sm:inline-flex ${
              scrolled
                ? "bg-emerald-600 text-white shadow-[0_8px_20px_-8px_rgba(5,150,105,0.65)] hover:bg-emerald-900"
                : "bg-emerald-500 text-white shadow-[0_8px_24px_-6px_rgba(16,185,129,0.6)] hover:bg-emerald-400"
            }`}
          >
            <span>Nhận báo giá</span>
            <ArrowRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
            className={`grid h-10 w-10 place-items-center rounded-xl transition-colors lg:hidden ${
              scrolled
                ? "bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                : "bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
            }`}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Menu di động"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-t border-emerald-950/10 bg-white/95 px-5 pb-6 pt-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) =>
                item.isRoute ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {item.label}
                  </a>
                )
              )}
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
              <a
                href={shinecSeed.company.hotlinePrimaryHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900"
              >
                <Phone size={15} />
                Hotline: {shinecSeed.company.hotlinePrimary}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenQuote("Nhận báo giá Cụm công nghiệp số 2 Đak Đoa");
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Nhận báo giá ngay
                <ArrowRight size={15} />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
