"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const topics = [
  { title: "Cảnh quan xanh", detail: "Định hướng tích hợp cây xanh và mặt nước vào không gian công nghiệp." },
  { title: "Tài nguyên tuần hoàn", detail: "Hướng tới sử dụng hiệu quả tài nguyên và kết nối các dòng vật chất." },
  { title: "Quản lý phát thải", detail: "Chỉ tiêu và kết quả thực tế sẽ được cập nhật khi có thông tin chính thức." },
];

export default function EsgFocus() {
  const [active, setActive] = useState(0);
  return <div className="esg-focus">
    <div><span className="panel-kicker">ĐỊNH HƯỚNG / KHÔNG PHẢI KẾT QUẢ ĐÃ ĐẠT</span><h3>Đo lường để<br />phát triển tốt hơn.</h3><p>{topics[active].detail}</p><Link className="text-link" href="/esg#chi-so">Xem thông tin ESG <ArrowUpRight size={16} /></Link></div>
    <div className="esg-focus-list" aria-label="Các định hướng ESG">{topics.map((topic, index) => <button key={topic.title} aria-pressed={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span><strong>{topic.title}</strong><i aria-hidden="true" /><small>Đang cập nhật chỉ số</small></button>)}</div>
  </div>;
}
