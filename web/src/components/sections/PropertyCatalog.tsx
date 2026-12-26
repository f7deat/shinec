"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Maximize2, Ruler } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import {
  shinecSeed,
  type PropertyCategoryId,
  type PropertyListing,
} from "@/lib/public-data";

const categories = shinecSeed.propertyCategories as {
  id: PropertyCategoryId;
  label: string;
}[];
const allProperties = shinecSeed.properties as PropertyListing[];

export default function PropertyCatalog({
  onOpenQuote,
}: {
  onOpenQuote: (subject?: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<PropertyCategoryId>("all");

  const filtered = useMemo(() => {
    if (activeCategory === "all") return allProperties;
    return allProperties.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="bat-dong-san" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="section-kicker before:hidden">
              Danh mục bất động sản công nghiệp
            </div>
            <h2 className="max-w-3xl text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-emerald-950 sm:text-4xl lg:text-[44px]">
              Đa dạng quỹ đất &amp; không gian{" "}
              <span className="text-emerald-600">đầu tư linh hoạt</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600">
              Dữ liệu được đồng bộ từ cấu trúc cơ sở dữ liệu dự án Cụm công nghiệp số 2 Đak Đoa — đáp ứng trọn vẹn nhu cầu từ đất công nghiệp, nhà xưởng xây sẵn đến văn phòng và khu thương mại.
            </p>
          </div>
        </Reveal>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Lọc danh mục bất động sản công nghiệp"
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                  active
                    ? "text-white"
                    : "border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-emerald-300 hover:text-emerald-800"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="propertyFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 shadow-[0_8px_20px_-6px_rgba(5,150,105,0.55)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Property Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const ready = item.status === "Sẵn sàng cho thuê";
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_28px_-18px_rgba(6,78,59,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-[0_24px_48px_-18px_rgba(5,150,105,0.28)]"
                >
                  {/* Image Header */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-emerald-950">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#022C22]/70 via-transparent to-[#022C22]/20" />

                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-emerald-950 shadow-sm">
                        Khu {item.code}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                          ready
                            ? "bg-emerald-500/90 text-white"
                            : "bg-slate-900/70 text-emerald-100"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-4">
                      <span className="rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        {item.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>

                    {/* Key Specs */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl border border-emerald-900/5 bg-[#F0FDF4]/70 p-3 text-xs">
                      <div className="flex items-center gap-2">
                        <Maximize2 size={14} className="shrink-0 text-emerald-600" />
                        <div>
                          <p className="text-[10px] font-medium text-slate-500">Quy mô</p>
                          <p className="font-semibold text-emerald-950">{item.area}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Ruler size={14} className="shrink-0 text-teal-600" />
                        <div>
                          <p className="text-[10px] font-medium text-slate-500">Diện tích lô</p>
                          <p className="truncate font-semibold text-emerald-950">
                            {item.lotSize}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.features.map((feat) => (
                        <span
                          key={feat}
                          className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex items-center justify-between gap-2.5 border-t border-slate-100 pt-5">
                      <button
                        type="button"
                        onClick={() => onOpenQuote(`${item.name} (${item.categoryLabel})`)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-900"
                      >
                        <span>Nhận báo giá</span>
                        <ArrowUpRight size={14} />
                      </button>
                      <Link
                        href={`/dich-vu/${item.slug}`}
                        className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                      >
                        <span>Chi tiết</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 text-center">
          <Link href="/dich-vu" className="text-link">
            Xem đầy đủ danh mục sản phẩm &amp; dịch vụ
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
