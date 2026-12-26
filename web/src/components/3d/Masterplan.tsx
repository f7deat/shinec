"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowUpRight, Box, Rotate3D } from "lucide-react";
import { industries, zones, type ZoneId } from "@/data/dakdoa-masterplan";

const MasterplanCanvas = dynamic(() => import("./MasterplanCanvas"), { ssr: false, loading: () => <p>Đang tải mô hình 3D...</p> });

export default function Masterplan() {
  const [selected, setSelected] = useState<ZoneId>("industry");
  const [active, setActive] = useState(false);
  const [notice, setNotice] = useState("");
  const [industry, setIndustry] = useState("Tất cả");
  const zone = zones.find((item) => item.id === selected)!;
  return <div className="masterplan">
    <div className="masterplan-map">
      {active ? <MasterplanCanvas selected={selected} onSelect={setSelected} /> : <div className="plan-placeholder">
        <div className="iso-plan" aria-hidden="true"><i /><i /><i /><i /></div>
        <button className="plan-start" onClick={() => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setNotice("Chế độ giảm chuyển động đang bật. Hãy dùng danh sách phân khu bên cạnh.");
            return;
          }
          const canvas = document.createElement("canvas");
          if (!canvas.getContext("webgl2") && !canvas.getContext("webgl")) {
            setNotice("Thiết bị không hỗ trợ WebGL. Hãy dùng danh sách phân khu bên cạnh.");
            return;
          }
          setActive(true);
        }}><Box size={18} /> Mở mô hình 3D</button>
        {notice && <p className="plan-warning" role="status">{notice}</p>}
      </div>}
      <span className="map-caption"><Rotate3D size={15} /> {active ? "Kéo để xoay · Cuộn để phóng to" : "Mô hình khái niệm · không theo tỷ lệ"}</span>
    </div>
    <div className="masterplan-panel">
      <span className="panel-kicker">01 / KHÁM PHÁ KHÔNG GIAN</span>
      <h3>{zone.name}</h3>
      <p>{zone.description}</p>
      <div className="zone-buttons" aria-label="Chọn phân khu minh họa">{zones.map((item) => <button type="button" aria-pressed={selected === item.id} key={item.id} onClick={() => setSelected(item.id)}><span style={{ backgroundColor: item.color }} />{item.name}</button>)}</div>
      <label className="industry-filter">Ngành nghề quan tâm<select value={industry} onChange={(event) => setIndustry(event.target.value)}>{industries.map((item) => <option key={item}>{item}</option>)}</select></label>
      <p className="plan-note">{industry === "Tất cả" ? "Chọn ngành nghề để trao đổi phương án phù hợp." : `${industry}: vui lòng liên hệ để xác nhận khả năng tiếp nhận và vị trí phù hợp.`}</p>
      <dl className="plan-facts"><div><dt>Diện tích phân khu</dt><dd>Đang cập nhật</dd></div><div><dt>Mật độ xây dựng</dt><dd>Đang cập nhật</dd></div></dl>
      <a href="#lien-he" className="text-link">Trao đổi cùng chuyên viên <ArrowUpRight size={16} /></a>
    </div>
  </div>;
}
