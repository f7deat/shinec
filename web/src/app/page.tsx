"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import NewsList from "@/components/NewsList";
import ServiceList from "@/components/ServiceList";
import LandPlotExplorer from "@/components/LandPlotExplorer";
import Masterplan from "@/components/3d/Masterplan";
import Story from "@/components/motion/Story";
import InvestorDock from "@/components/sections/InvestorDock";
import EsgFocus from "@/components/sections/EsgFocus";
import InfraShowcase from "@/components/sections/InfraShowcase";
import LeadForm from "@/components/sections/LeadForm";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Factory,
  Leaf,
  MapPin,
  Menu,
  Phone,
  TreePine,
  X,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  ["Gần 75", "ha", "Quy mô"],
  ["435,8", "tỷ đồng", "Tổng vốn"],
  ["68", "%", "Đất công nghiệp"],
  ["13", "%", "Cảnh quan & hồ nước"],
  ["2.000", "m³/ngày đêm", "Nước thải theo quy hoạch"],
];

const esg = [
  { letter: "E", title: "Môi trường", text: "Xử lý nước thải tập trung, cây xanh, mặt nước và kinh tế tuần hoàn.", icon: Leaf },
  { letter: "S", title: "Xã hội", text: "Việc làm địa phương, đào tạo, an toàn lao động và gắn kết cộng đồng.", icon: TreePine },
  { letter: "G", title: "Quản trị", text: "Minh bạch pháp lý, tuân thủ và giám sát vận hành thông minh.", icon: Factory },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <MotionConfig reducedMotion="user"><main>
      <header className="site-header">
        <a className="brand brand-logo" href="#" aria-label="Đak Đoa Industrial Cluster - Shinec Gia Lai">
          <Image src="/dakdoa-logo.png" alt="Đak Đoa Industrial Cluster" width={2583} height={458} priority />
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Điều hướng chính" onClick={() => setMenuOpen(false)}>
          <a href="#gioi-thieu">Dự án</a>
          <a href="#quy-hoach">Mặt bằng</a>
          <a href="#ha-tang">Hạ tầng</a>
          <Link href="/esg">ESG</Link>
          <a href="#tin-tuc">Tin tức</a>
          <a href="#lien-he">Liên hệ</a>
        </nav>
        <div className="header-actions">
          <a className="primary-btn header-btn" href="#lien-he">Đăng ký đầu tư <ArrowRight size={17} /></a>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Đóng menu" : "Mở menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-strata" aria-hidden="true"><div className="strata strata-one" /><div className="strata strata-two" /><div className="strata strata-three" /></div>
        <motion.div className="hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="eyebrow"><span /> GIA LAI, VIỆT NAM · THE CENTRAL HIGHLANDS</div>
          <h1>Đánh thức<br />tiềm năng <em>cao nguyên.</em></h1>
          <p>Cụm công nghiệp số 2 Đak Đoa — nơi tầm nhìn đầu tư gặp gỡ tương lai phát triển xanh.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#quy-hoach">Khám phá mặt bằng 3D <ArrowUpRight size={18} /></a>
            <a className="outline-btn" href="#lien-he">Yêu cầu hồ sơ năng lực <ArrowRight size={17} /></a>
          </div>
        </motion.div>
        <div className="hero-location"><MapPin size={16} /> ĐAK ĐOA, GIA LAI <span> / ẢNH MINH HỌA</span></div>
        <div className="hero-index">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="stats" aria-label="Số liệu dự án">
        {stats.map(([value, unit, label]) => (
          <div className="stat" key={label}>
            <strong>{value}</strong><small>{unit}</small>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="intro section" id="gioi-thieu">
        <div className="section-copy">
          <div className="section-kicker">Về dự án</div>
          <h2>Không gian phát triển<br />đủ rộng cho <em>tầm nhìn dài hạn</em></h2>
          <p>Cụm công nghiệp số 2 Đak Đoa là dự án do Công ty Cổ phần Shinec Gia Lai phát triển, hướng tới mô hình công nghiệp sinh thái, thông minh và tích hợp ESG.</p>
          <a className="text-link" href="#quy-hoach">Tìm hiểu dự án <ArrowRight size={17} /></a>
        </div>
        <div className="intro-visual">
          <Image src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85" alt="Ảnh minh họa cảnh quan thiên nhiên, không phải ảnh dự án" width={1200} height={800} sizes="(max-width: 900px) 100vw, 55vw" />
          <div className="eco-badge"><Leaf size={22} /><span><strong>ESG</strong><small>Định hướng phát triển</small></span></div>
        </div>
      </section>

      <Story />

      <section className="esg-section section" id="esg">
        <div className="section-heading centered">
          <div className="section-kicker">Phát triển bền vững</div>
          <h2>Một tương lai <em>xanh hơn</em></h2>
        </div>
        <div className="esg-grid">
          {esg.map((item) => (
            <motion.article className="esg-card" key={item.letter} whileHover={{ y: -6 }}>
              <div className="esg-letter">{item.letter}</div>
              <item.icon className="esg-icon" size={30} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link href={`/esg#${item.letter.toLowerCase()}`} aria-label={`Tìm hiểu ${item.title}`}><ArrowRight size={18} /></Link>
            </motion.article>
          ))}
        </div>
        <EsgFocus />
      </section>

      <section className="connection section">
        <div className="section-copy">
          <div className="section-kicker">Kết nối chiến lược</div>
          <h2>Mở ra cửa ngõ<br /><em>đến thị trường</em></h2>
          <p>Kết nối đến Quốc lộ 19, sân bay Pleiku, cảng Quy Nhơn, cửa khẩu Lệ Thanh và vùng nguyên liệu Tây Nguyên.</p>
          <div className="connect-tags"><span>QL19</span><span>Sân bay Pleiku</span><span>Cảng Quy Nhơn</span><span>Cửa khẩu Lệ Thanh</span></div>
        </div>
        <div className="connection-map" aria-label="Sơ đồ kết nối vùng">
          <svg viewBox="0 0 700 360" role="img" aria-label="Bản đồ kết nối">
            <path className="map-route" d="M70 260 C180 230, 230 100, 350 150 S510 250, 630 90" />
            <path className="map-route faded" d="M90 300 C210 280, 260 210, 380 220 S520 130, 650 210" />
            <circle cx="350" cy="150" r="10" /><circle cx="350" cy="150" r="18" className="pulse" />
            <g className="map-label"><rect x="270" y="92" width="160" height="42" rx="21" /><text x="350" y="118" textAnchor="middle">Đak Đoa</text></g>
            <g className="map-dot dot1"><circle cx="630" cy="90" r="7" /><text x="645" y="96">Pleiku</text></g>
            <g className="map-dot dot2"><circle cx="650" cy="210" r="7" /><text x="585" y="215">Quy Nhơn</text></g>
          </svg>
        </div>
        <p>Sơ đồ minh họa, không theo tỷ lệ địa lý.</p>
      </section>

      <section className="planning section" id="quy-hoach">
        <div className="section-heading">
          <div>
            <div className="section-kicker">Mặt bằng quy hoạch</div>
            <h2>Khám phá từng <em>phân khu</em></h2>
          </div>
          <span className="planning-status">Bản vẽ đang cập nhật</span>
        </div>
        <p className="planning-intro">Khám phá các chức năng dự kiến trong không gian công nghiệp hướng tới phát triển bền vững.</p>
        <Masterplan />
        <p className="planning-disclaimer">Mô hình chỉ mang tính minh họa ý tưởng, không phản ánh vị trí, diện tích hay ranh giới quy hoạch thực tế. Bản vẽ chính thức đang cập nhật.</p>
        <div className="published-plots"><h3>Thông tin phân khu được công bố</h3><LandPlotExplorer /></div>
      </section>

      <InfraShowcase />

      <section className="services section" id="dich-vu">
        <div className="section-heading centered">
          <div className="section-kicker">Sản phẩm – Dịch vụ</div>
          <h2>Giải pháp hạ tầng <em>đồng bộ</em></h2>
        </div>
        <ServiceList compact />
        <div className="service-all"><Link className="text-link" href="/dich-vu">Xem tất cả dịch vụ <ArrowRight size={17} /></Link></div>
      </section>

      <section className="industries section">
        <div className="section-heading centered">
          <div className="section-kicker">Ngành nghề thu hút</div>
          <h2>Xây dựng chuỗi giá trị <em>mở rộng</em></h2>
        </div>
        <div className="industry-list">
          {["Chế biến nông - lâm sản & thực phẩm","Thiết bị nông nghiệp","Cơ khí & máy móc","May mặc","Hàng tiêu dùng","Công nghiệp phụ trợ","Logistics","Công nghiệp sạch"].map((item, i) => (
            <div key={item}><span>0{i + 1}</span><strong>{item}</strong><ArrowRight /></div>
          ))}
        </div>
      </section>

      <section className="process section">
        <div className="section-heading centered">
          <div className="section-kicker">Quy trình đầu tư</div>
          <h2>Đồng hành <em>từ đầu đến vận hành</em></h2>
        </div>
        <div className="process-line">
          {["Tư vấn","Khảo sát","Đăng ký","Thủ tục","Xây dựng","Vận hành"].map((item, i) => (
            <div className="process-step" key={item}><span>{i + 1}</span><strong>{item}</strong></div>
          ))}
        </div>
      </section>

      <section className="news section" id="tin-tuc">
        <div className="section-heading">
          <div><div className="section-kicker">Tin tức & tiến độ</div><h2>Cập nhật <em>mới nhất</em></h2></div>
          <Link className="text-link" href="/tin-tuc">Xem tất cả <ArrowRight size={17} /></Link>
        </div>
        <NewsList compact />
      </section>

      <section className="contact section" id="lien-he">
        <div className="contact-copy">
          <div className="section-kicker light">Liên hệ tư vấn</div>
          <h2>Bắt đầu dự án<br />của bạn <em>ngay hôm nay</em></h2>
          <p>Đội ngũ Shinec Gia Lai sẵn sàng tư vấn giải pháp đầu tư phù hợp.</p>
          <div className="hotline"><Phone size={19} /><span><small>Hotline</small><strong>Đang cập nhật</strong></span></div>
        </div>
        <LeadForm />
      </section>

      <footer>
        <div className="footer-main">
          <div className="footer-brand"><div className="brand"><span className="brand-mark">S</span><span><strong>SHINEC</strong><small>GIA LAI</small></span></div><p>Cụm công nghiệp sinh thái giữa cao nguyên.</p></div>
          <div><strong>Liên kết</strong><a href="#gioi-thieu">Giới thiệu</a><Link href="/dich-vu">Dịch vụ</Link><Link href="/esg">ESG</Link></div>
          <div><strong>Thông tin</strong><a href="#tin-tuc">Tin tức</a><a href="#lien-he">Liên hệ</a></div>
          <div><strong>Địa chỉ</strong><p>Xã Đak Đoa<br />tỉnh Gia Lai</p></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Công ty Cổ phần Shinec Gia Lai</span><span>Chính sách bảo mật · Điều khoản sử dụng</span></div>
      </footer>
      <InvestorDock />
    </main></MotionConfig>
  );
}
