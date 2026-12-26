"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import NewsList from "@/components/NewsList";
import ServiceList from "@/components/ServiceList";
import LandPlotExplorer from "@/components/LandPlotExplorer";
import Masterplan from "@/components/3d/Masterplan";
import Story from "@/components/motion/Story";
import PageLoader, { ScrollProgressBar } from "@/components/motion/PageLoader";
import { Reveal } from "@/components/motion/Reveal";
import InvestorDock from "@/components/sections/InvestorDock";
import EsgFocus from "@/components/sections/EsgFocus";
import EsgMetricsPreview from "@/components/sections/EsgMetricsPreview";
import InfraShowcase from "@/components/sections/InfraShowcase";
import LeadForm from "@/components/sections/LeadForm";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Factory,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  TreePine,
  Waves,
  X,
} from "lucide-react";

const stats = [
  ["Gần 75", "ha", "Tổng quy mô dự án"],
  ["435,8", "tỷ đồng", "Tổng vốn đầu tư"],
  ["68", "%", "Đất công nghiệp & dịch vụ"],
  ["13", "%", "Cây xanh & sông hồ"],
  ["2.000", "m³/ngày", "Xử lý nước thải tuần hoàn"],
];

const esg = [
  {
    letter: "E",
    title: "Môi trường",
    text: "Cây xanh đa tầng, sông hồ điều hòa, xử lý nước thải tuần hoàn và năng lượng tái tạo.",
    icon: Leaf,
  },
  {
    letter: "S",
    title: "Xã hội",
    text: "Việc làm địa phương, đào tạo kỹ thuật, an toàn PCCC và không gian cộng đồng xanh.",
    icon: TreePine,
  },
  {
    letter: "G",
    title: "Quản trị",
    text: "Minh bạch pháp lý, hạ tầng mạng IoT và giám sát vận hành thông minh 24/7.",
    icon: Factory,
  },
];

const realEstateHighlights = [
  "Đất công nghiệp cho thuê",
  "Nhà xưởng xây sẵn (RBF)",
  "Đất dịch vụ",
  "Văn phòng cho thuê",
  "Trung tâm thương mại",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <PageLoader />
        <ScrollProgressBar />

        <header className="site-header">
          <a className="brand brand-logo" href="#" aria-label="Đak Đoa Industrial Cluster - Shinec Gia Lai">
            <Image src="/dakdoa-logo.png" alt="Đak Đoa Industrial Cluster" width={2583} height={458} priority />
          </a>
          <nav
            className={menuOpen ? "nav nav-open" : "nav"}
            aria-label="Điều hướng chính"
            onClick={() => setMenuOpen(false)}
          >
            <a href="#gioi-thieu">Dự án</a>
            <a href="#ha-tang">Hạ tầng xanh</a>
            <a href="#dich-vu">Bất động sản</a>
            <a href="#quy-hoach">Mặt bằng 3D</a>
            <Link href="/esg">ESG</Link>
            <a href="#tin-tuc">Tin tức</a>
            <a href="#lien-he">Liên hệ</a>
          </nav>
          <div className="header-actions">
            <a className="header-phone" href="tel:0975788929">
              <Phone size={15} />
              <span>0975 788 929</span>
            </a>
            <a className="primary-btn header-btn" href="#lien-he">
              Đăng ký đầu tư <ArrowRight size={17} />
            </a>
            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>

        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-overlay" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-strata" aria-hidden="true">
            <div className="strata strata-one" />
            <div className="strata strata-two" />
            <div className="strata strata-three" />
          </div>
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="eyebrow">
              <span /> GIA LAI, VIỆT NAM · CÔNG NGHIỆP XANH &amp; TUẦN HOÀN
            </div>
            <h1>
              Đánh thức
              <br />
              tiềm năng <em>cao nguyên.</em>
            </h1>
            <p>
              Cụm công nghiệp số 2 Đak Đoa — hệ sinh thái công nghiệp sinh thái hài hòa giữa cây xanh, sông hồ, năng lượng sạch và hạ tầng thông minh.
            </p>
            <div className="hero-tags" aria-label="Loại hình bất động sản công nghiệp">
              {realEstateHighlights.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="hero-actions">
              <a className="primary-btn" href="#quy-hoach">
                Khám phá mặt bằng 3D <ArrowUpRight size={18} />
              </a>
              <a className="outline-btn" href="#dich-vu">
                Xem quỹ đất &amp; nhà xưởng <ArrowRight size={17} />
              </a>
            </div>
          </motion.div>
          <div className="hero-location">
            <MapPin size={16} /> 14 TRẦN HƯNG ĐẠO, PLEIKU · ĐAK ĐOA, GIA LAI
          </div>
          <div className="hero-index">
            CUỘN ĐỂ KHÁM PHÁ <span>↓</span>
          </div>
        </section>

        <section className="stats" aria-label="Số liệu dự án">
          {stats.map(([value, unit, label], index) => (
            <motion.div
              className="stat"
              key={label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <strong>{value}</strong>
              <small>{unit}</small>
              <span>{label}</span>
            </motion.div>
          ))}
        </section>

        <section className="intro section" id="gioi-thieu">
          <Reveal className="section-copy">
            <div className="section-kicker">Về dự án Shinec Gia Lai</div>
            <h2>
              Không gian phát triển
              <br />
              gắn kết <em>thiên nhiên &amp; tuần hoàn</em>
            </h2>
            <p>
              Cụm công nghiệp số 2 Đak Đoa do Công ty Cổ phần Shinec Gia Lai phát triển, kiến tạo mô hình công nghiệp xanh với mật độ cây xanh và sông hồ điều hòa lớn, hệ thống xử lý nước thải, PCCC, điện lực, hạ tầng mạng và giao thông đồng bộ.
            </p>
            <div className="intro-pills">
              <span>
                <TreePine size={15} /> Cây xanh đa tầng
              </span>
              <span>
                <Waves size={15} /> Sông hồ điều hòa
              </span>
              <span>
                <Leaf size={15} /> Kinh tế tuần hoàn
              </span>
            </div>
            <a className="text-link" href="#ha-tang">
              Khám phá hạ tầng xanh <ArrowRight size={17} />
            </a>
          </Reveal>
          <Reveal delay={0.1} className="intro-visual">
            <Image
              src="/images/eco-industrial-art.jpg"
              alt="Minh họa hệ sinh thái công nghiệp xanh, năng lượng tái tạo, cây xanh và mặt nước tại Shinec Gia Lai"
              width={1200}
              height={680}
              sizes="(max-width: 900px) 100vw, 55vw"
            />
            <div className="eco-badge">
              <Leaf size={22} />
              <span>
                <strong>ESG</strong>
                <small>Công nghiệp tuần hoàn</small>
              </span>
            </div>
          </Reveal>
        </section>

        <Story />

        <InfraShowcase />

        <section className="services section" id="dich-vu">
          <Reveal>
            <div className="section-heading centered">
              <div className="section-kicker">Bất động sản công nghiệp &amp; Dịch vụ</div>
              <h2>
                Đa dạng không gian
                <br />
                <em>đầu tư &amp; vận hành</em>
              </h2>
              <p className="section-lead">
                Cung cấp đầy đủ đất công nghiệp cho thuê, nhà xưởng xây sẵn, đất dịch vụ, văn phòng, thương mại và dịch vụ hỗ trợ trọn gói.
              </p>
            </div>
          </Reveal>
          <ServiceList compact />
          <div className="service-all">
            <Link className="text-link" href="/dich-vu">
              Xem tất cả sản phẩm &amp; dịch vụ <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="planning section" id="quy-hoach">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Mặt bằng quy hoạch</div>
              <h2>
                Khám phá từng <em>phân khu</em>
              </h2>
            </div>
            <span className="planning-status">Dữ liệu đồng bộ từ hệ thống</span>
          </div>
          <p className="planning-intro">
            Tương tác với mô hình 3D khái niệm hoặc tra cứu chi tiết từng phân khu đất công nghiệp, nhà xưởng xây sẵn, đất dịch vụ, văn phòng, thương mại và mảng xanh sông hồ.
          </p>
          <Masterplan />
          <p className="planning-disclaimer">
            Mô hình 3D chỉ mang tính minh họa ý tưởng; thông tin chi tiết phân khu bên dưới được cập nhật trực tiếp từ cơ sở dữ liệu dự án.
          </p>
          <div className="published-plots">
            <h3>Thông tin phân khu được công bố</h3>
            <LandPlotExplorer />
          </div>
        </section>

        <section className="esg-section section" id="esg">
          <Reveal>
            <div className="section-heading centered">
              <div className="section-kicker">Phát triển bền vững</div>
              <h2>
                Công nghiệp xanh &amp; <em>tuần hoàn</em>
              </h2>
            </div>
          </Reveal>
          <div className="esg-grid">
            {esg.map((item, idx) => (
              <motion.article
                className="esg-card"
                key={item.letter}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="esg-letter">{item.letter}</div>
                <item.icon className="esg-icon" size={30} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link href={`/esg#${item.letter.toLowerCase()}`} aria-label={`Tìm hiểu ${item.title}`}>
                  <ArrowRight size={18} />
                </Link>
              </motion.article>
            ))}
          </div>
          <EsgFocus />
          <EsgMetricsPreview />
        </section>

        <section className="connection section">
          <Reveal className="section-copy">
            <div className="section-kicker">Kết nối chiến lược</div>
            <h2>
              Mở ra cửa ngõ
              <br />
              <em>đến thị trường</em>
            </h2>
            <p>
              Kết nối thuận tiện đến Quốc lộ 19, sân bay Pleiku, cảng Quy Nhơn, cửa khẩu quốc tế Lệ Thanh và vùng nguyên liệu nông – lâm sản Tây Nguyên.
            </p>
            <div className="connect-tags">
              <span>Quốc lộ 19</span>
              <span>Sân bay Pleiku</span>
              <span>Cảng Quy Nhơn</span>
              <span>Cửa khẩu Lệ Thanh</span>
            </div>
          </Reveal>
          <div className="connection-map" aria-label="Sơ đồ kết nối vùng">
            <svg viewBox="0 0 700 360" role="img" aria-label="Bản đồ kết nối">
              <path className="map-route" d="M70 260 C180 230, 230 100, 350 150 S510 250, 630 90" />
              <path className="map-route faded" d="M90 300 C210 280, 260 210, 380 220 S520 130, 650 210" />
              <circle cx="350" cy="150" r="10" />
              <circle cx="350" cy="150" r="18" className="pulse" />
              <g className="map-label">
                <rect x="270" y="92" width="160" height="42" rx="21" />
                <text x="350" y="118" textAnchor="middle">
                  Đak Đoa
                </text>
              </g>
              <g className="map-dot dot1">
                <circle cx="630" cy="90" r="7" />
                <text x="645" y="96">
                  Pleiku
                </text>
              </g>
              <g className="map-dot dot2">
                <circle cx="650" cy="210" r="7" />
                <text x="585" y="215">
                  Quy Nhơn
                </text>
              </g>
            </svg>
          </div>
          <p>Sơ đồ minh họa kết nối giao thương khu vực Tây Nguyên – Duyên hải miền Trung.</p>
        </section>

        <section className="industries section">
          <Reveal>
            <div className="section-heading centered">
              <div className="section-kicker">Ngành nghề thu hút</div>
              <h2>
                Xây dựng chuỗi giá trị <em>mở rộng</em>
              </h2>
            </div>
          </Reveal>
          <div className="industry-list">
            {[
              "Chế biến nông - lâm sản & thực phẩm",
              "Thiết bị nông nghiệp",
              "Cơ khí & máy móc",
              "May mặc",
              "Hàng tiêu dùng",
              "Công nghiệp phụ trợ",
              "Logistics & kho vận",
              "Công nghiệp sạch & năng lượng",
            ].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
              >
                <span>0{i + 1}</span>
                <strong>{item}</strong>
                <ArrowRight />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="process section">
          <Reveal>
            <div className="section-heading centered">
              <div className="section-kicker">Quy trình đầu tư</div>
              <h2>
                Đồng hành <em>từ đầu đến vận hành</em>
              </h2>
            </div>
          </Reveal>
          <div className="process-line">
            {["Tư vấn", "Khảo sát", "Đăng ký", "Thủ tục", "Xây dựng", "Vận hành"].map((item, i) => (
              <motion.div
                className="process-step"
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
              >
                <span>{i + 1}</span>
                <strong>{item}</strong>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="news section" id="tin-tuc">
          <div className="section-heading">
            <div>
              <div className="section-kicker">Tin tức &amp; tiến độ</div>
              <h2>
                Cập nhật <em>mới nhất</em>
              </h2>
            </div>
            <Link className="text-link" href="/tin-tuc">
              Xem tất cả <ArrowRight size={17} />
            </Link>
          </div>
          <NewsList compact />
        </section>

        <section className="contact section" id="lien-he">
          <div className="contact-copy">
            <div className="section-kicker light">Liên hệ tư vấn đầu tư</div>
            <h2>
              Bắt đầu dự án
              <br />
              của bạn <em>ngay hôm nay</em>
            </h2>
            <p>
              Đội ngũ Shinec Gia Lai sẵn sàng tư vấn quỹ đất công nghiệp, nhà xưởng xây sẵn, đất dịch vụ, văn phòng và giải pháp đầu tư bền vững.
            </p>
            <div className="contact-channels">
              <div className="hotline">
                <Phone size={19} />
                <span>
                  <small>Điện thoại liên hệ</small>
                  <strong>
                    <a href="tel:0975788929">0975 788 929</a> · <a href="tel:+84977952368">+84 97 795 23 68</a>
                  </strong>
                </span>
              </div>
              <div className="hotline">
                <Mail size={19} />
                <span>
                  <small>Email</small>
                  <strong>
                    <a href="mailto:congtyshinecgialai@gmail.com">congtyshinecgialai@gmail.com</a>
                  </strong>
                </span>
              </div>
              <div className="hotline">
                <MapPin size={19} />
                <span>
                  <small>Văn phòng đại diện</small>
                  <strong>14 Trần Hưng Đạo, Phường Tây Sơn, TP.Pleiku, Gia Lai</strong>
                </span>
              </div>
              <div className="hotline">
                <ArrowUpRight size={19} />
                <span>
                  <small>Facebook chính thức</small>
                  <strong>
                    <a
                      href="https://www.facebook.com/shinecgialai/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      facebook.com/shinecgialai
                    </a>
                  </strong>
                </span>
              </div>
            </div>
          </div>
          <LeadForm />
        </section>

        <footer>
          <div className="footer-main">
            <div className="footer-brand">
              <div className="brand">
                <span className="brand-mark">S</span>
                <span>
                  <strong>SHINEC</strong>
                  <small>GIA LAI</small>
                </span>
              </div>
              <p>
                Cụm công nghiệp sinh thái, tuần hoàn và phát triển bền vững giữa cao nguyên Gia Lai.
              </p>
            </div>
            <div>
              <strong>Liên kết</strong>
              <a href="#gioi-thieu">Giới thiệu</a>
              <a href="#ha-tang">Hạ tầng xanh</a>
              <Link href="/dich-vu">Bất động sản &amp; Dịch vụ</Link>
              <Link href="/esg">ESG</Link>
            </div>
            <div>
              <strong>Thông tin &amp; Kênh kết nối</strong>
              <a href="#tin-tuc">Tin tức</a>
              <a href="#lien-he">Liên hệ tư vấn</a>
              <a
                href="https://www.facebook.com/shinecgialai/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook Shinec Gia Lai
              </a>
              <a href="mailto:congtyshinecgialai@gmail.com">congtyshinecgialai@gmail.com</a>
            </div>
            <div>
              <strong>Địa chỉ &amp; Hotline</strong>
              <p>
                14 Trần Hưng Đạo, Phường Tây Sơn,
                <br />
                TP.Pleiku, Gia Lai
              </p>
              <p>
                <a href="tel:0975788929">0975 788 929</a>
                <br />
                <a href="tel:+84977952368">+84 97 795 23 68</a>
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Công ty Cổ phần Shinec Gia Lai</span>
            <span>Cụm công nghiệp số 2 Đak Đoa · Công nghiệp xanh &amp; tuần hoàn</span>
          </div>
        </footer>
        <InvestorDock />
      </main>
    </MotionConfig>
  );
}
