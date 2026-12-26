"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, MapPin, ShieldCheck } from "lucide-react";
import { shinecSeed } from "@/lib/public-data";

export default function HeroSection({
  onOpenQuote,
}: {
  onOpenQuote: (subject?: string) => void;
}) {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#022C22] pt-24 text-white"
    >
      {/* Background image with slow zoom */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("/images/eco-industrial-aerial.jpg")' }}
        initial={reduced ? undefined : { scale: 1.08 }}
        animate={reduced ? undefined : { scale: 1.0 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />

      {/* Emerald / Teal Gradient Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(2,44,34,0.93) 0%, rgba(6,78,59,0.78) 46%, rgba(13,148,136,0.34) 100%), linear-gradient(0deg, rgba(2,44,34,0.82) 0%, transparent 40%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle architectural grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(167,243,208,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(167,243,208,0.6) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(ellipse at 70% 45%, #000 0%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-28 pt-10 sm:px-6 sm:pb-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-300/30 bg-emerald-950/55 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              {shinecSeed.company.name} · Gia Lai
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-balance text-3xl font-bold leading-[1.14] tracking-[-0.025em] text-white sm:text-5xl lg:text-[54px]"
            >
              Cụm Công Nghiệp Số 2 Đak Đoa –{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-100 bg-clip-text text-transparent">
                Kiến Tạo Hệ Sinh Thái Công Nghiệp Xanh &amp; Tuần Hoàn
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-5 max-w-2xl text-base font-light leading-relaxed text-emerald-50/90 sm:text-lg"
            >
              Quy mô <strong className="font-semibold text-white">75 ha</strong> giữa cao nguyên Gia Lai — hài hòa cây xanh đa tầng, sông hồ điều hòa, năng lượng sạch và hạ tầng kỹ thuật thông minh cho nhà đầu tư bền vững.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#bat-dong-san"
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-500 px-6 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(16,185,129,0.55)] transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                <span>Khám phá quỹ đất</span>
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>

              <button
                type="button"
                onClick={() => onOpenQuote("Nhận báo giá quỹ đất & nhà xưởng Đak Đoa")}
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white hover:text-emerald-950"
              >
                <span>Nhận báo giá ngay</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </motion.div>

            {/* Highlight tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.56 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-emerald-100/85"
            >
              <span className="inline-flex items-center gap-1.5">
                <Leaf size={14} className="text-emerald-300" />
                ≥ 13% cây xanh &amp; sông hồ điều hòa
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-teal-300" />
                7 hạng mục hạ tầng chuẩn xanh đồng bộ
              </span>
            </motion.div>
          </div>

          {/* Right floating glass summary card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200">
                    Tổng quan nhanh
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    {shinecSeed.company.projectName}
                  </p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-400/20 text-emerald-200">
                  <Leaf size={20} />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#022C22]/55 p-4">
                  <p className="text-2xl font-bold tabular-nums text-emerald-300">75 ha</p>
                  <p className="mt-1 text-xs text-emerald-50/80">Tổng quy mô đất</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#022C22]/55 p-4">
                  <p className="text-2xl font-bold tabular-nums text-teal-300">≥ 13%</p>
                  <p className="mt-1 text-xs text-emerald-50/80">Cây xanh &amp; sông hồ</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#022C22]/55 p-4">
                  <p className="text-2xl font-bold tabular-nums text-emerald-200">2.000 m³</p>
                  <p className="mt-1 text-xs text-emerald-50/80">Xử lý nước thải/ngày</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#022C22]/55 p-4">
                  <p className="text-2xl font-bold tabular-nums text-white">435,8 tỷ</p>
                  <p className="mt-1 text-xs text-emerald-50/80">Tổng vốn đầu tư</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-emerald-500/20 px-4 py-3 text-xs text-emerald-100">
                <span>Sẵn sàng kết nối QL19 · Pleiku · Quy Nhơn</span>
                <a
                  href="#ha-tang"
                  className="font-semibold text-white underline decoration-emerald-300 underline-offset-4 hover:text-emerald-200"
                >
                  Hạ tầng →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-[#022C22]/45 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs text-emerald-100/90 sm:px-6">
          <span className="inline-flex items-center gap-2 font-medium">
            <MapPin size={14} className="text-emerald-300" />
            {shinecSeed.company.locationShort}
          </span>
          <a
            href="#tam-nhin"
            className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.14em] text-emerald-200 transition hover:text-white"
          >
            <span>Cuộn để khám phá</span>
            <motion.span
              animate={reduced ? undefined : { y: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            >
              <ArrowDown size={14} />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
