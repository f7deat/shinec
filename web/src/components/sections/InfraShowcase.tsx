"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { DynamicIcon } from "@/components/ui/IconMap";
import { shinecSeed, type InfraItem } from "@/lib/public-data";

const infraItems = shinecSeed.infrastructure as InfraItem[];

export default function InfraShowcase({
  onOpenQuote,
}: {
  onOpenQuote?: (subject?: string) => void;
}) {
  const [activeId, setActiveId] = useState<string>(infraItems[0].id);
  const current = infraItems.find((item) => item.id === activeId) ?? infraItems[0];

  return (
    <section
      id="ha-tang"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F0FDF4]/80 to-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="section-kicker">Hạ tầng kỹ thuật đồng bộ</div>
              <h2 className="text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-emerald-950 sm:text-4xl lg:text-[44px]">
                7 hạng mục hạ tầng cốt lõi{" "}
                <span className="text-teal-600">chuẩn công nghiệp xanh</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Chọn từng hạng mục bên dưới để khám phá thông số thiết kế, khả năng đáp ứng sản xuất và định hướng phát triển bền vững toàn khu.
            </p>
          </div>
        </Reveal>

        {/* 7 Interactive Infrastructure Cards/Tabs */}
        <div
          role="tablist"
          aria-label="7 hạng mục hạ tầng kỹ thuật đồng bộ"
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7"
        >
          {infraItems.map((item) => {
            const selected = item.id === current.id;
            const isTeal = item.accent === "teal";
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={`group relative flex flex-col items-start gap-2.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                  selected
                    ? isTeal
                      ? "border-teal-600 bg-gradient-to-br from-teal-600 to-emerald-800 text-white shadow-[0_14px_30px_-10px_rgba(13,148,136,0.48)] -translate-y-0.5"
                      : "border-emerald-700 bg-gradient-to-br from-emerald-600 to-emerald-900 text-white shadow-[0_14px_30px_-10px_rgba(5,150,105,0.48)] -translate-y-0.5"
                    : "border-emerald-900/10 bg-white text-slate-800 shadow-[0_4px_16px_-10px_rgba(6,78,59,0.12)] hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_12px_24px_-12px_rgba(5,150,105,0.25)]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl transition-colors ${
                      selected
                        ? "bg-white/20 text-white"
                        : isTeal
                          ? "bg-teal-50 text-teal-700 group-hover:bg-teal-100"
                          : "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100"
                    }`}
                  >
                    <DynamicIcon name={item.icon} size={18} />
                  </span>
                  <span
                    className={`text-[11px] font-bold tabular-nums ${
                      selected ? "text-emerald-100" : "text-slate-400"
                    }`}
                  >
                    {item.code}
                  </span>
                </div>
                <strong className="text-[13px] font-semibold leading-snug">
                  {item.shortLabel}
                </strong>
                <span
                  className={`line-clamp-1 text-[10.5px] ${
                    selected ? "text-emerald-100/90" : "text-slate-500"
                  }`}
                >
                  {item.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Detail Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 overflow-hidden rounded-3xl border border-emerald-900/10 bg-white shadow-[0_24px_55px_-26px_rgba(6,78,59,0.22)]"
          >
            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              {/* Visual Side */}
              <div className="group relative min-h-[260px] overflow-hidden bg-emerald-950 lg:min-h-[380px]">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#022C22]/80 via-[#022C22]/20 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-sm backdrop-blur-md">
                  <DynamicIcon name={current.icon} size={14} className="text-emerald-600" />
                  Hạng mục {current.code} / 07
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="inline-block rounded-full bg-emerald-500/30 px-3 py-1 text-[11px] font-semibold backdrop-blur-md">
                    {current.badge}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    {current.name}
                  </h3>
                </div>
              </div>

              {/* Detail Specs Side */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {current.summary}
                  </p>

                  {/* Spec rows */}
                  <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                    {current.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-2xl border border-emerald-100 bg-[#F0FDF4]/60 p-4"
                      >
                        <dt className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-700">
                          {spec.label}
                        </dt>
                        <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-slate-900">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Highlights */}
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {current.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-[13px] font-medium text-slate-700"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-600"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
                  {onOpenQuote ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuote(`Tài liệu kỹ thuật hạ tầng: ${current.name}`)
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(5,150,105,0.5)] transition hover:bg-emerald-900"
                    >
                      Nhận hồ sơ kỹ thuật
                      <ArrowUpRight size={16} />
                    </button>
                  ) : (
                    <a
                      href="#lien-he"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
                    >
                      Nhận hồ sơ kỹ thuật
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  <span className="text-xs font-medium text-slate-500">
                    Tiêu chuẩn hạ tầng đồng bộ theo quy hoạch 1/500
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
