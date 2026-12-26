"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import PageLoader, { ScrollProgressBar } from "@/components/motion/PageLoader";
import { Reveal } from "@/components/motion/Reveal";
import HeroSection from "@/components/sections/HeroSection";
import StatsVisionSection from "@/components/sections/StatsVisionSection";
import InfraShowcase from "@/components/sections/InfraShowcase";
import PropertyCatalog from "@/components/sections/PropertyCatalog";
import Masterplan from "@/components/3d/Masterplan";
import LandPlotExplorer from "@/components/LandPlotExplorer";
import EsgFocus from "@/components/sections/EsgFocus";
import EsgMetricsPreview from "@/components/sections/EsgMetricsPreview";
import NewsList from "@/components/NewsList";
import LeadForm from "@/components/sections/LeadForm";
import InvestorDock from "@/components/sections/InvestorDock";
import LeadModal from "@/components/ui/LeadModal";
import { DynamicIcon } from "@/components/ui/IconMap";
import { shinecSeed } from "@/lib/public-data";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSubject, setModalSubject] = useState("");

  const openQuoteModal = useCallback((subject = "") => {
    setModalSubject(subject);
    setModalOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        <PageLoader />
        <ScrollProgressBar />
        <Navbar onOpenQuote={openQuoteModal} />

        <main>
          {/* 1. Hero Section */}
          <HeroSection onOpenQuote={openQuoteModal} />

          {/* 2. Stats (Count-up) & Green Vision */}
          <StatsVisionSection onOpenQuote={openQuoteModal} />

          {/* 3. Interactive Infrastructure (7 Core Items) */}
          <InfraShowcase onOpenQuote={openQuoteModal} />

          {/* 4. Filterable Industrial Real Estate Catalog from Seed/DB */}
          <PropertyCatalog onOpenQuote={openQuoteModal} />

          {/* 5. 3D Masterplan & Published Land Plots from DB */}
          <section
            id="quy-hoach"
            className="bg-gradient-to-b from-[#022C22] via-[#064E3B] to-[#022C22] py-20 text-white sm:py-28"
          >
            <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
              <Reveal>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="section-kicker light">Mặt bằng quy hoạch</div>
                    <h2 className="text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
                      Khám phá từng{" "}
                      <span className="text-emerald-300">phân khu chức năng</span>
                    </h2>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-emerald-100 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Đồng bộ cơ sở dữ liệu dự án
                  </span>
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/80">
                  Tương tác với mô hình 3D khái niệm hoặc tra cứu chi tiết từng phân khu đất công nghiệp, nhà xưởng xây sẵn, đất dịch vụ, văn phòng, thương mại và công viên sông hồ.
                </p>
              </Reveal>

              <div className="mt-9">
                <Masterplan />
              </div>

              <div className="mt-14 border-t border-emerald-300/20 pt-10">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  Danh sách phân khu được công bố
                </h3>
                <LandPlotExplorer onOpenQuote={openQuoteModal} />
              </div>
            </div>
          </section>

          {/* 6. ESG & Sustainable Development */}
          <section id="esg" className="bg-[#F8FAFC] py-20 sm:py-28">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
              <Reveal>
                <div className="flex flex-col items-center text-center">
                  <div className="section-kicker before:hidden">
                    Phát triển bền vững (ESG)
                  </div>
                  <h2 className="text-3xl font-bold tracking-[-0.025em] text-emerald-950 sm:text-4xl lg:text-[42px]">
                    Công nghiệp xanh &amp;{" "}
                    <span className="text-teal-600">kinh tế tuần hoàn</span>
                  </h2>
                </div>
              </Reveal>

              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {shinecSeed.esgPillars.map((item, idx) => {
                  const isCenter = idx === 1;
                  return (
                    <motion.article
                      key={item.letter}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      whileHover={{ y: -5 }}
                      className={`relative flex min-h-[290px] flex-col overflow-hidden rounded-3xl border p-8 transition-shadow ${
                        isCenter
                          ? "border-emerald-800 bg-gradient-to-br from-emerald-800 to-[#022C22] text-white shadow-[0_24px_48px_-20px_rgba(6,78,59,0.5)]"
                          : "border-slate-200 bg-white text-slate-900 shadow-[0_10px_28px_-20px_rgba(6,78,59,0.16)] hover:border-emerald-300 hover:shadow-[0_20px_42px_-20px_rgba(5,150,105,0.28)]"
                      }`}
                    >
                      <span
                        className={`pointer-events-none absolute right-6 top-2 text-8xl font-bold leading-none ${
                          isCenter ? "text-white/10" : "text-emerald-900/5"
                        }`}
                      >
                        {item.letter}
                      </span>
                      <div
                        className={`grid h-12 w-12 place-items-center rounded-2xl ${
                          isCenter
                            ? "bg-white/15 text-emerald-300"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        <DynamicIcon name={item.icon} size={24} />
                      </div>
                      <h3 className="mt-10 text-2xl font-bold">{item.title}</h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isCenter ? "text-emerald-100/90" : "text-slate-600"
                        }`}
                      >
                        {item.text}
                      </p>
                      <Link
                        href={`/esg#${item.letter.toLowerCase()}`}
                        aria-label={`Tìm hiểu ${item.title}`}
                        className={`mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-xs font-semibold transition hover:gap-2.5 ${
                          isCenter ? "text-emerald-300" : "text-emerald-700"
                        }`}
                      >
                        Khám phá chi tiết <ArrowRight size={15} />
                      </Link>
                    </motion.article>
                  );
                })}
              </div>

              <EsgFocus />
              <EsgMetricsPreview />
            </div>
          </section>

          {/* 7. Strategic Connection + Target Industries + Process */}
          <section className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
              {/* Regional Connection */}
              <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <Reveal>
                  <div className="section-kicker">Kết nối chiến lược</div>
                  <h2 className="text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-emerald-950 sm:text-4xl">
                    Cửa ngõ giao thương{" "}
                    <span className="text-emerald-600">Tây Nguyên – Duyên hải</span>
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    Từ Đak Đoa dễ dàng kết nối trục Quốc lộ 19 tới sân bay Pleiku, cảng biển Quy Nhơn, cửa khẩu quốc tế Lệ Thanh và vùng nguyên liệu nông – lâm sản trù phú.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {shinecSeed.connections.map((conn) => (
                      <div
                        key={conn.label}
                        className="rounded-2xl border border-emerald-900/10 bg-[#F0FDF4]/60 p-4"
                      >
                        <strong className="text-sm font-bold text-emerald-950">
                          {conn.label}
                        </strong>
                        <p className="mt-0.5 text-xs text-slate-600">{conn.desc}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-[#F0FDF4] via-white to-[#CCFBF1]/50 p-6 shadow-[0_20px_50px_-28px_rgba(6,78,59,0.2)] sm:p-8">
                    <svg
                      viewBox="0 0 700 340"
                      className="h-auto w-full"
                      role="img"
                      aria-label="Sơ đồ minh họa kết nối giao thông Đak Đoa - Pleiku - Quy Nhơn - Lệ Thanh"
                    >
                      <defs>
                        <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#059669" />
                          <stop offset="100%" stopColor="#0D9488" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M70 250 C190 220, 230 110, 355 155 S510 235, 625 90"
                        fill="none"
                        stroke="url(#routeGrad)"
                        strokeWidth="4"
                        strokeDasharray="10 7"
                      />
                      <path
                        d="M95 290 C220 260, 270 195, 395 215 S530 140, 645 215"
                        fill="none"
                        stroke="#99F6E4"
                        strokeWidth="3"
                        strokeDasharray="8 6"
                      />
                      <circle cx="355" cy="155" r="24" fill="rgba(5,150,105,0.16)" />
                      <circle cx="355" cy="155" r="10" fill="#059669" stroke="#FFFFFF" strokeWidth="4" />
                      <rect x="275" y="92" width="160" height="40" rx="20" fill="#064E3B" />
                      <text x="355" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                        CCN số 2 Đak Đoa
                      </text>
                      <circle cx="625" cy="90" r="8" fill="#0D9488" stroke="#FFFFFF" strokeWidth="3" />
                      <text x="580" y="68" fill="#064E3B" fontSize="12" fontWeight="700">
                        Sân bay Pleiku
                      </text>
                      <circle cx="645" cy="215" r="8" fill="#0D9488" stroke="#FFFFFF" strokeWidth="3" />
                      <text x="545" y="246" fill="#064E3B" fontSize="12" fontWeight="700">
                        Cảng Quy Nhơn
                      </text>
                      <circle cx="95" cy="290" r="8" fill="#059669" stroke="#FFFFFF" strokeWidth="3" />
                      <text x="55" y="268" fill="#064E3B" fontSize="12" fontWeight="700">
                        CK Lệ Thanh
                      </text>
                    </svg>
                    <p className="mt-2 text-center text-xs text-slate-500">
                      Sơ đồ minh họa kết nối giao thương trục Quốc lộ 19 vùng Tây Nguyên – Duyên hải miền Trung.
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Target Industries */}
              <div className="mt-24">
                <Reveal>
                  <div className="flex flex-col items-center text-center">
                    <div className="section-kicker before:hidden">
                      Ngành nghề thu hút
                    </div>
                    <h2 className="text-3xl font-bold tracking-[-0.025em] text-emerald-950 sm:text-4xl">
                      Hệ sinh thái chuỗi giá trị{" "}
                      <span className="text-emerald-600">bền vững</span>
                    </h2>
                  </div>
                </Reveal>
                <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {shinecSeed.industries.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.3, delay: i * 0.03 }}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition hover:border-emerald-300 hover:bg-[#F0FDF4]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="text-xs font-bold tabular-nums text-emerald-600">
                          0{i + 1}
                        </span>
                        <strong className="text-sm font-semibold text-slate-900">
                          {item}
                        </strong>
                      </div>
                      <ArrowRight size={16} className="shrink-0 text-emerald-700" />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Investment Process */}
              <div className="mt-24">
                <Reveal>
                  <div className="flex flex-col items-center text-center">
                    <div className="section-kicker before:hidden">Quy trình đầu tư</div>
                    <h2 className="text-3xl font-bold tracking-[-0.025em] text-emerald-950 sm:text-4xl">
                      Đồng hành{" "}
                      <span className="text-teal-600">từ khảo sát đến vận hành</span>
                    </h2>
                  </div>
                </Reveal>
                <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {shinecSeed.investmentSteps.map((s, i) => (
                    <motion.div
                      key={s.step}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: i * 0.05 }}
                      className="flex flex-col items-center rounded-2xl border border-emerald-900/8 bg-[#F0FDF4]/50 p-5 text-center"
                    >
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-full text-sm font-bold ${
                          i === 0
                            ? "bg-emerald-600 text-white shadow-[0_8px_20px_-6px_rgba(5,150,105,0.6)]"
                            : "border border-emerald-300 bg-white text-emerald-800"
                        }`}
                      >
                        {s.step}
                      </span>
                      <strong className="mt-3.5 text-sm font-bold text-slate-900">
                        {s.title}
                      </strong>
                      <span className="mt-1 text-xs leading-snug text-slate-600">
                        {s.desc}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 8. Latest News */}
          <section id="tin-tuc" className="bg-[#F8FAFC] py-20 sm:py-28">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="section-kicker">Tin tức &amp; tiến độ</div>
                  <h2 className="text-3xl font-bold tracking-[-0.025em] text-emerald-950 sm:text-4xl">
                    Cập nhật <span className="text-emerald-600">mới nhất</span>
                  </h2>
                </div>
                <Link href="/tin-tuc" className="text-link">
                  Xem tất cả tin tức <ArrowRight size={16} />
                </Link>
              </div>
              <NewsList compact />
            </div>
          </section>

          {/* 9. Contact Section */}
          <section
            id="lien-he"
            className="bg-gradient-to-br from-[#064E3B] via-[#043d2e] to-[#022C22] py-20 text-white sm:py-28"
          >
            <div className="mx-auto grid max-w-[1280px] items-start gap-12 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div>
                <div className="section-kicker light">Liên hệ tư vấn đầu tư</div>
                <h2 className="text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
                  Bắt đầu dự án của bạn{" "}
                  <span className="text-emerald-300">ngay hôm nay</span>
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-emerald-100/85">
                  Đội ngũ {shinecSeed.company.name} sẵn sàng tư vấn quỹ đất công nghiệp, nhà xưởng xây sẵn, đất dịch vụ, văn phòng và lộ trình đầu tư bền vững.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <Phone size={19} className="mt-0.5 shrink-0 text-emerald-300" />
                    <div>
                      <p className="text-xs text-emerald-200/80">Hotline tư vấn</p>
                      <p className="mt-0.5 text-base font-semibold">
                        <a
                          href={shinecSeed.company.hotlinePrimaryHref}
                          className="hover:text-emerald-300"
                        >
                          {shinecSeed.company.hotlinePrimary}
                        </a>{" "}
                        ·{" "}
                        <a
                          href={shinecSeed.company.hotlineSecondaryHref}
                          className="hover:text-emerald-300"
                        >
                          {shinecSeed.company.hotlineSecondary}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <Mail size={19} className="mt-0.5 shrink-0 text-emerald-300" />
                    <div>
                      <p className="text-xs text-emerald-200/80">Email chính thức</p>
                      <a
                        href={`mailto:${shinecSeed.company.email}`}
                        className="mt-0.5 block text-base font-semibold hover:text-emerald-300"
                      >
                        {shinecSeed.company.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <MapPin size={19} className="mt-0.5 shrink-0 text-emerald-300" />
                    <div>
                      <p className="text-xs text-emerald-200/80">Văn phòng đại diện</p>
                      <p className="mt-0.5 text-base font-semibold leading-snug">
                        {shinecSeed.company.address}
                      </p>
                    </div>
                  </div>

                  <a
                    href={shinecSeed.company.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-white"
                  >
                    <ArrowUpRight size={17} />
                    Facebook chính thức Shinec Gia Lai
                  </a>
                </div>
              </div>

              <LeadForm />
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-[#022C22] text-white">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 pb-12 pt-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-emerald-400/50 bg-emerald-500/15 text-lg font-bold text-emerald-300">
                  S
                </span>
                <div>
                  <p className="text-base font-bold tracking-[0.18em]">SHINEC</p>
                  <p className="text-[10px] tracking-[0.26em] text-emerald-300">
                    GIA LAI
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-emerald-100/75">
                {shinecSeed.company.projectName} — hệ sinh thái công nghiệp xanh, tuần hoàn và phát triển bền vững tại cao nguyên Gia Lai.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 text-sm">
              <strong className="mb-1 text-emerald-200">Khám phá</strong>
              <a href="#tam-nhin" className="text-emerald-100/75 hover:text-white">
                Tầm nhìn bền vững
              </a>
              <a href="#ha-tang" className="text-emerald-100/75 hover:text-white">
                7 Hạ tầng cốt lõi
              </a>
              <a href="#bat-dong-san" className="text-emerald-100/75 hover:text-white">
                Danh mục BĐS công nghiệp
              </a>
              <Link href="/esg" className="text-emerald-100/75 hover:text-white">
                Báo cáo &amp; Chỉ số ESG
              </Link>
            </div>

            <div className="flex flex-col gap-2.5 text-sm">
              <strong className="mb-1 text-emerald-200">Thông tin</strong>
              <Link href="/dich-vu" className="text-emerald-100/75 hover:text-white">
                Sản phẩm &amp; Dịch vụ
              </Link>
              <a href="#tin-tuc" className="text-emerald-100/75 hover:text-white">
                Tin tức &amp; Tiến độ
              </a>
              <a
                href={shinecSeed.company.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-100/75 hover:text-white"
              >
                Facebook Shinec Gia Lai
              </a>
              <button
                type="button"
                onClick={() => openQuoteModal("Đăng ký nhận báo giá")}
                className="w-fit text-left text-emerald-300 hover:text-white"
              >
                Nhận báo giá ngay →
              </button>
            </div>

            <div className="flex flex-col gap-2 text-sm text-emerald-100/75">
              <strong className="mb-1 text-emerald-200">Địa chỉ &amp; Hotline</strong>
              <p className="leading-relaxed">{shinecSeed.company.address}</p>
              <a
                href={shinecSeed.company.hotlinePrimaryHref}
                className="font-semibold text-white hover:text-emerald-300"
              >
                {shinecSeed.company.hotlinePrimary}
              </a>
              <a
                href={shinecSeed.company.hotlineSecondaryHref}
                className="hover:text-emerald-300"
              >
                {shinecSeed.company.hotlineSecondary}
              </a>
              <a
                href={`mailto:${shinecSeed.company.email}`}
                className="hover:text-emerald-300"
              >
                {shinecSeed.company.email}
              </a>
            </div>
          </div>

          <div className="border-t border-white/10">
            <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-emerald-200/65 sm:flex-row sm:items-center sm:px-6">
              <span>© 2026 {shinecSeed.company.name}</span>
              <span>
                {shinecSeed.company.projectName} · 75 ha · Công nghiệp xanh &amp; tuần hoàn
              </span>
            </div>
          </div>
        </footer>

        <InvestorDock onOpenQuote={openQuoteModal} />
        <LeadModal
          open={modalOpen}
          subject={modalSubject}
          onClose={closeQuoteModal}
        />
      </div>
    </MotionConfig>
  );
}
