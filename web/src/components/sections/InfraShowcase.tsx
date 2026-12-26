"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Droplets, MoveUpRight, Route, Zap } from "lucide-react";

const items = [
  { icon: Route, number: "01", name: "Giao thông nội khu", text: "Định hướng kết nối thuận tiện giữa các khu chức năng." },
  { icon: Zap, number: "02", name: "Điện & cấp nước", text: "Hạ tầng thiết yếu hỗ trợ hoạt động sản xuất." },
  { icon: Droplets, number: "03", name: "Xử lý nước thải", text: "Định hướng xử lý tập trung theo quy hoạch." },
  { icon: MoveUpRight, number: "04", name: "Kết nối logistics", text: "Tiếp cận các tuyến giao thương và vùng nguyên liệu." },
];

export default function InfraShowcase() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const canScroll = event.deltaY > 0
        ? element.scrollLeft < element.scrollWidth - element.clientWidth - 1
        : element.scrollLeft > 0;
      if (canScroll) {
        event.preventDefault();
        element.scrollLeft += event.deltaY;
      }
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, []);
  return <section className="infra-section" id="ha-tang">
    <div className="infra-heading section"><div><div className="section-kicker">Hạ tầng cho tương lai</div><h2>Nền tảng vững chắc.<br /><em>Giá trị dài lâu.</em></h2></div><p>Kéo ngang để khám phá <span>→</span></p></div>
    <div ref={track} className="infra-track" tabIndex={0} aria-label="Danh sách hạ tầng, cuộn ngang để xem">
      {items.map((item) => <article key={item.number}><div><item.icon size={26} /><span>{item.number} / 04</span></div><h3>{item.name}</h3><p>{item.text}</p><ArrowUpRight size={20} /></article>)}
    </div>
  </section>;
}
