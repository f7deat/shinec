"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Leaf } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { DynamicIcon } from "@/components/ui/IconMap";
import { shinecSeed } from "@/lib/public-data";

export default function StatsVisionSection({
  onOpenQuote,
}: {
  onOpenQuote: (subject?: string) => void;
}) {
  return (
    <section
      id="tam-nhin"
      className="relative bg-gradient-to-b from-[#F0FDF4] via-white to-[#F8FAFC] pb-20 pt-10 sm:pb-28 sm:pt-14"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        {/* Count-Up Statistics Grid */}
        <div
          aria-label="Các chỉ số nổi bật dự án"
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4"
        >
          {shinecSeed.stats.map((stat, idx) => (
              <motion.article
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-[0_12px_32px_-20px_rgba(6,78,59,0.22)] transition-shadow hover:border-emerald-300 hover:shadow-[0_20px_40px_-18px_rgba(5,150,105,0.28)]"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <DynamicIcon name={stat.icon} size={18} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-teal-600/80">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-2xl font-bold tracking-tight text-emerald-950 sm:text-[26px]">
                    <CountUp
                      to={stat.value}
                      decimals={stat.decimals}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{stat.detail}</p>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 transition-opacity group-hover:opacity-100" />
              </motion.article>
          ))}
        </div>

        {/* Green Vision Split */}
        <div className="mt-20 grid items-center gap-12 lg:mt-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <div className="section-kicker">Tầm nhìn bền vững</div>
            <h2 className="text-3xl font-bold leading-[1.18] tracking-[-0.025em] text-emerald-950 sm:text-4xl lg:text-[42px]">
              Phát triển công nghiệp hài hòa cùng{" "}
              <span className="text-emerald-600">thiên nhiên &amp; kinh tế tuần hoàn</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-600">
              Cụm công nghiệp số 2 Đak Đoa được {shinecSeed.company.name} định hướng phát triển trở thành hình mẫu cụm công nghiệp sinh thái tại khu vực Tây Nguyên — nơi doanh nghiệp sản xuất an toàn, tiết kiệm tài nguyên và đáp ứng trọn vẹn tiêu chuẩn ESG xuất khẩu.
            </p>

            <div className="mt-7 grid gap-3.5">
              {shinecSeed.visionHighlights.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 rounded-2xl border border-emerald-900/8 bg-white p-4 shadow-[0_8px_24px_-18px_rgba(6,78,59,0.2)] transition-all hover:border-emerald-200 hover:shadow-[0_14px_30px_-18px_rgba(5,150,105,0.28)]"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-700">
                      <DynamicIcon name={item.icon} size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ha-tang"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Khám phá 7 hạ tầng cốt lõi
                <ArrowRight size={16} />
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote("Nhận hồ sơ tầm nhìn & quy hoạch xanh")}
                className="text-link"
              >
                Nhận hồ sơ năng lực
              </button>
            </div>
          </Reveal>

          {/* Visual Showcase */}
          <Reveal delay={0.12}>
            <div className="group relative">
              <div className="overflow-hidden rounded-3xl border border-emerald-900/10 bg-white p-2.5 shadow-[0_28px_65px_-28px_rgba(6,78,59,0.28)]">
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/eco-industrial-art.jpg"
                    alt="Hệ sinh thái công nghiệp xanh, cây xanh, mặt nước điều hòa và năng lượng sạch tại Cụm công nghiệp số 2 Đak Đoa"
                    fill
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-white">
                    <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium backdrop-blur-md">
                      Mô hình Cụm công nghiệp Sinh thái · Tuần hoàn
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white/95 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(6,78,59,0.25)] backdrop-blur-md sm:-left-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white">
                  <Leaf size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-emerald-950">Định hướng ESG</p>
                  <p className="text-[11px] font-medium text-slate-600">
                    Xanh · Tuần hoàn · Bền vững
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
