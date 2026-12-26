"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Leaf } from "lucide-react";

export function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduced) return null;
  return (
    <motion.div
      className="scroll-progress-bar"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

export default function PageLoader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setVisible(false), 1200);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && !reduced && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#022C22] px-6 text-white"
          role="status"
          aria-label="Đang tải trang Shinec Gia Lai"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 25% 25%, rgba(5,150,105,0.28) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(13,148,136,0.24) 0%, transparent 50%)",
            }}
            aria-hidden="true"
          />

          <motion.div
            className="relative flex w-full max-w-md flex-col items-center gap-6 text-center"
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative grid h-20 w-20 place-items-center rounded-full bg-emerald-500/15 text-emerald-300 shadow-[0_0_40px_rgba(5,150,105,0.28)]"
              aria-hidden="true"
            >
              <motion.span
                className="absolute -inset-1.5 rounded-full border-2 border-teal-200/15 border-t-emerald-400 border-r-teal-400"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
              />
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                <Leaf size={30} strokeWidth={1.8} />
              </motion.div>
            </div>

            <div className="space-y-2">
              <p className="text-2xl font-bold tracking-[0.22em] text-white">
                SHINEC GIA LAI
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-200/90">
                Cụm Công Nghiệp Số 2 Đak Đoa · 75 ha Xanh &amp; Tuần Hoàn
              </p>
            </div>

            <div
              className="h-1 w-full max-w-xs overflow-hidden rounded-full bg-white/10"
              aria-hidden="true"
            >
              <motion.div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-emerald-200"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
