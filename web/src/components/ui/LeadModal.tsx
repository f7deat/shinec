"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Leaf, X } from "lucide-react";
import LeadForm from "@/components/sections/LeadForm";

export default function LeadModal({
  open,
  subject = "",
  onClose,
}: {
  open: boolean;
  subject?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-[#022C22]/75 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Dialog */}
          <motion.div
            className="relative z-10 max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng biểu mẫu"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-800"
            >
              <X size={18} />
            </button>

            <div className="mb-5 pr-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                <Leaf size={13} />
                Tư vấn đầu tư &amp; Báo giá
              </div>
              <h2
                id="lead-modal-title"
                className="mt-3 text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl"
              >
                Nhận báo giá &amp; lịch khảo sát thực địa
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Để lại thông tin, chuyên viên Shinec Gia Lai sẽ gửi hồ sơ quy hoạch, bảng giá ưu đãi và hỗ trợ khảo sát trực tiếp tại Đak Đoa.
              </p>
            </div>

            <LeadForm
              visit
              defaultSubject={subject}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
