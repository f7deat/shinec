"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function InvestorDock({
  onOpenQuote,
}: {
  onOpenQuote: (subject?: string) => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.85);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      className={`fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-emerald-400/25 bg-[#022C22]/90 py-2 pl-4 pr-2 text-white shadow-[0_18px_45px_-12px_rgba(2,44,34,0.65)] backdrop-blur-xl transition-all duration-300 sm:bottom-5 sm:gap-5 sm:pl-5 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
      inert={!visible}
    >
      <span className="hidden text-[11px] font-semibold tracking-wider text-emerald-200 md:inline">
        SHINEC GIA LAI · CCN SỐ 2 ĐAK ĐOA
      </span>
      <a
        href="#bat-dong-san"
        className="text-xs font-medium text-emerald-50/90 transition hover:text-emerald-300"
      >
        Quỹ đất
      </a>
      <a
        href="#ha-tang"
        className="text-xs font-medium text-emerald-50/90 transition hover:text-emerald-300"
      >
        Hạ tầng
      </a>
      <a
        href="#quy-hoach"
        className="hidden text-xs font-medium text-emerald-50/90 transition hover:text-emerald-300 sm:inline"
      >
        Mặt bằng 3D
      </a>
      <button
        type="button"
        onClick={() => onOpenQuote("Đăng ký khảo sát thực địa CCN số 2 Đak Đoa")}
        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-400"
      >
        <span>Nhận báo giá</span>
        <ArrowUpRight size={14} />
      </button>
    </div>
  );
}
