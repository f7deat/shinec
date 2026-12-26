"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Droplets,
  Flame,
  Route,
  Trees,
  Wifi,
  Zap,
} from "lucide-react";

const infraItems = [
  {
    id: "green-water",
    number: "01",
    icon: Trees,
    name: "Cây xanh & Sông hồ",
    badge: "13% diện tích (~9,75 ha)",
    summary:
      "Công viên cây xanh đa tầng kết hợp sông hồ điều hòa giúp điều tiết vi khí hậu, giữ nước tự nhiên và tạo cảnh quan sinh thái đặc trưng cao nguyên.",
    specs: [
      { label: "Tỷ lệ cảnh quan", value: "13% tổng diện tích dự án" },
      { label: "Hồ điều hòa", value: "Tích hợp sông hồ & dải cây xanh cách ly" },
      { label: "Giá trị tuần hoàn", value: "Tưới tiêu từ nguồn nước tái chế đạt chuẩn" },
    ],
  },
  {
    id: "wastewater",
    number: "02",
    icon: Droplets,
    name: "Xử lý nước thải",
    badge: "2.000 m³/ngày đêm",
    summary:
      "Nhà máy xử lý nước thải tập trung công nghệ sinh học tiên tiến, giám sát quan trắc tự động 24/7 và định hướng tuần hoàn tái sử dụng nước.",
    specs: [
      { label: "Công suất quy hoạch", value: "2.000 m³/ngày đêm" },
      { label: "Mục tiêu tuần hoàn", value: "Tái sử dụng ≥ 30% nước sau xử lý" },
      { label: "Giám sát", value: "Quan trắc online kết nối Sở TN&MT" },
    ],
  },
  {
    id: "fire-safety",
    number: "03",
    icon: Flame,
    name: "Phòng cháy chữa cháy",
    badge: "Chuẩn QCVN 24/7",
    summary:
      "Hệ thống PCCC đồng bộ với trạm bơm chuyên dụng, bể dự trữ nước chữa cháy và mạng lưới trụ cấp nước áp lực cao dọc mọi tuyến đường nội khu.",
    specs: [
      { label: "Mạng lưới trụ cứu hỏa", value: "Phủ 100% các trục giao thông nội khu" },
      { label: "Hệ thống cảnh báo", value: "Cảm biến & trung tâm trực PCCC 24/7" },
      { label: "Nhà xưởng xây sẵn", value: "Tích hợp Sprinkler & báo cháy tự động" },
    ],
  },
  {
    id: "power",
    number: "04",
    icon: Zap,
    name: "Điện lực & Năng lượng sạch",
    badge: "Lưới ổn định + Solar",
    summary:
      "Cấp điện liên tục từ lưới điện trung thế kết hợp trạm biến áp nội khu, đồng thời ưu tiên triển khai điện mặt trời áp mái và năng lượng tái tạo.",
    specs: [
      { label: "Nguồn cấp", value: "Lưới điện trung thế 22kV đấu nối tận lô" },
      { label: "Năng lượng tái tạo", value: "Sẵn sàng điện mặt trời áp mái ≥ 40% RBF" },
      { label: "Hạ tầng tuyến", value: "Ngầm hóa an toàn, mỹ quan công nghiệp xanh" },
    ],
  },
  {
    id: "network",
    number: "05",
    icon: Wifi,
    name: "Hạ tầng mạng & IoT",
    badge: "Cáp quang & 5G",
    summary:
      "Hạ tầng viễn thông cáp quang ngầm đa nhà mạng tốc độ cao, sẵn sàng cho nhà máy thông minh, camera AI an ninh và điều hành số.",
    specs: [
      { label: "Kết nối", value: "Cáp quang băng thông rộng đa nhà mạng" },
      { label: "Phủ sóng", value: "Hỗ trợ 5G & mạng IoT công nghiệp" },
      { label: "An ninh thông minh", value: "Camera AI kiểm soát ra vào 24/7" },
    ],
  },
  {
    id: "traffic",
    number: "06",
    icon: Route,
    name: "Giao thông & Logistics",
    badge: "Kết nối QL19",
    summary:
      "Hệ thống đường nội khu tải trọng lớn, vỉa hè cây xanh và kết nối trực tiếp Quốc lộ 19, sân bay Pleiku, cảng Quy Nhơn, cửa khẩu Lệ Thanh.",
    specs: [
      { label: "Giao thông nội khu", value: "Đường trục chính rộng, xe container lưu thông" },
      { label: "Sân bay Pleiku", value: "Kết nối nhanh phục vụ chuyên gia & hàng hóa" },
      { label: "Cảng biển & Cửa khẩu", value: "Thông thương cảng Quy Nhơn & Lệ Thanh" },
    ],
  },
] as const;

export default function InfraShowcase() {
  const [activeId, setActiveId] = useState<string>(infraItems[0].id);
  const current = infraItems.find((item) => item.id === activeId) ?? infraItems[0];

  return (
    <section className="infra-section" id="ha-tang">
      <div className="section">
        <div className="infra-heading">
          <div>
            <div className="section-kicker">Hệ sinh thái &amp; Hạ tầng kỹ thuật</div>
            <h2>
              Cây xanh, sông hồ &amp; hạ tầng
              <br />
              <em>đồng bộ chuẩn xanh.</em>
            </h2>
          </div>
          <p className="infra-subcopy">
            Chọn từng hạng mục hạ tầng để xem thông số thiết kế, định hướng vận hành tuần hoàn và khả năng đáp ứng sản xuất.
          </p>
        </div>

        <div className="infra-tabs" role="tablist" aria-label="Các hạng mục hạ tầng kỹ thuật">
          {infraItems.map((item) => {
            const Icon = item.icon;
            const selected = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={selected ? "infra-tab is-active" : "infra-tab"}
                onClick={() => setActiveId(item.id)}
              >
                <span className="infra-tab-top">
                  <Icon size={20} />
                  <span>{item.number}</span>
                </span>
                <strong>{item.name}</strong>
                <small>{item.badge}</small>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="infra-detail-card"
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="infra-detail-main">
              <span className="panel-kicker">
                {current.number} / 06 · {current.badge}
              </span>
              <h3>{current.name}</h3>
              <p>{current.summary}</p>
              <a className="text-link" href="#lien-he">
                Nhận tài liệu kỹ thuật hạ tầng <ArrowUpRight size={16} />
              </a>
            </div>
            <dl className="infra-detail-specs">
              {current.specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
