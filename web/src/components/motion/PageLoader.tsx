"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Leaf } from "lucide-react";

export function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  if (reduced) return null;
  return <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />;
}

export default function PageLoader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setVisible(false), 850);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && !reduced && (
        <motion.div
          className="page-loader"
          role="status"
          aria-label="Đang tải trang Shinec Gia Lai"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="page-loader-inner"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="loader-emblem" aria-hidden="true">
              <motion.span
                className="loader-ring"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 3.2, ease: "linear" }}
              />
              <Leaf size={26} />
            </div>
            <div className="loader-brand">
              <strong>SHINEC GIA LAI</strong>
              <span>CỤM CÔNG NGHIỆP SỐ 2 ĐAK ĐOA · CÔNG NGHIỆP XANH &amp; TUẦN HOÀN</span>
            </div>
            <div className="loader-bar-track" aria-hidden="true">
              <motion.div
                className="loader-bar-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
