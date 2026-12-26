"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

const chapters = [
  ["01", "Vị trí chiến lược", "Từ Gia Lai, kết nối vùng nguyên liệu Tây Nguyên với các tuyến giao thương và thị trường rộng lớn hơn."],
  ["02", "Hạ tầng đồng bộ", "Không gian công nghiệp hướng tới hệ thống giao thông, điện, nước và xử lý nước thải đồng bộ."],
  ["03", "Tư duy tuần hoàn", "Đặt hiệu quả tài nguyên, cảnh quan và định hướng ESG vào hành trình phát triển dài hạn."],
  ["04", "Đồng hành đầu tư", "Shinec Gia Lai kết nối nhà đầu tư với thông tin dự án, khảo sát và các bước thủ tục phù hợp."],
];

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  return <section className="story section" id="cau-chuyen" ref={ref}>
    <div className="story-sticky">
      <span className="section-kicker">Tầm nhìn phát triển</span>
      <h2>Từ cao nguyên<br />đến chuỗi cung ứng <em>xanh.</em></h2>
      <p>Bốn mảnh ghép cho một tương lai công nghiệp hài hòa cùng thiên nhiên.</p>
      <motion.div className="story-orbit" style={reduced ? undefined : { rotate }} aria-hidden="true"><div className="strata strata-one" /><div className="strata strata-two" /><div className="strata strata-three" /><span>DAK DOA<br /><small>GIA LAI, VIETNAM</small></span></motion.div>
    </div>
    <div className="story-chapters">{chapters.map(([number, title, text]) => <article key={number}><span>{number} / 04</span><h3>{title}</h3><p>{text}</p></article>)}</div>
  </section>;
}
