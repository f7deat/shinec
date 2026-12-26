import Link from "next/link";
import { connection } from "next/server";
import { Droplets, Factory, Leaf, Recycle, Users, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import EsgDocuments from "@/components/EsgDocuments";

export const metadata: Metadata = {
  title: "Phát triển bền vững ESG | Shinec Gia Lai",
  description: "Định hướng môi trường, xã hội và quản trị của Cụm công nghiệp số 2 Đak Đoa.",
};
export const instant = false;

type Metric = { id: number; name: string; pillar: string; target: string | null; actual: string | null; reportingPeriod: string | null; source: string | null };
type MetricPage = { items: Metric[]; total: number; page: number; pageSize: number };
type Props = { searchParams: Promise<{ page?: string }> };

async function getMetrics(page: number): Promise<MetricPage | null> {
  await connection();
  const base = process.env.API_INTERNAL_URL || "http://localhost:5015";
  try {
    const response = await fetch(`${base}/api/v1/esg-metrics?page=${page}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`ESG metrics API returned ${response.status}`);
    return await response.json() as MetricPage;
  } catch (error) {
    console.error("Could not load ESG metrics:", error);
    return null;
  }
}

export default async function EsgPage({ searchParams }: Props) {
  const rawPage = Number((await searchParams).page ?? "1");
  const page = Number.isSafeInteger(rawPage) && rawPage >= 1 && rawPage <= 100000 ? rawPage : 1;
  const metrics = await getMetrics(page);

  return <main className="esg-page">
    <header className="esg-hero">
      <div className="esg-wrap">
        <Link href="/">← Trang chủ</Link>
        <p className="esg-eyebrow">Shinec Gia Lai · Phát triển bền vững</p>
        <h1>Phát triển cùng<br /><em>thiên nhiên</em></h1>
        <p>Định hướng cụm công nghiệp sinh thái, thông minh, gắn kết con người và tôn trọng hệ sinh thái cao nguyên.</p>
        <a href="#chi-so" className="outline-btn">Khám phá chỉ số ESG ↓</a>
        <p className="esg-image-note">Ảnh nền minh họa</p>
      </div>
    </header>

    <section className="esg-wrap esg-intro">
      <div><span className="esg-label">Cách tiếp cận</span><h2>Ba trụ cột.<br /><em>Một tầm nhìn dài hạn.</em></h2></div>
      <p>ESG là định hướng phát triển của dự án, không phải công bố kết quả đã đạt được. Tiến độ và số liệu thực tế sẽ được cập nhật khi có nguồn thông tin chính thức.</p>
    </section>

    <section className="esg-wrap esg-pillars" aria-label="Ba trụ cột ESG">
      <article id="e"><Leaf /><span>E / Định hướng</span><h2>Môi trường</h2><p>Hướng tới xử lý nước thải tập trung, không gian cây xanh và mặt nước, kinh tế tuần hoàn, cộng sinh công nghiệp, năng lượng tái tạo và quản lý phát thải.</p></article>
      <article id="s"><Users /><span>S / Định hướng</span><h2>Xã hội</h2><p>Hướng tới việc làm địa phương, an toàn lao động, đào tạo và phúc lợi, không gian công viên mang bản sắc Tây Nguyên và gắn kết cộng đồng.</p></article>
      <article id="g"><ShieldCheck /><span>G / Định hướng</span><h2>Quản trị</h2><p>Hướng tới minh bạch pháp lý, tuân thủ, giám sát vận hành thông minh và công bố báo cáo.</p></article>
    </section>

    <section className="esg-cycle">
      <div className="esg-wrap"><span className="esg-label">Kinh tế tuần hoàn · Định hướng</span>
        <h2>Cùng tạo nên <em>vòng tuần hoàn</em></h2>
        <p>Định hướng kết nối dòng nước, chất thải và năng lượng; phương án triển khai cụ thể đang được cập nhật.</p>
        <div className="cycle-diagram" aria-label="Sơ đồ định hướng tuần hoàn nước, chất thải và năng lượng">
          <div><Droplets /><strong>Nước</strong><span>Thu gom & xử lý</span></div>
          <span className="cycle-arrow" aria-hidden="true">→</span>
          <div><Recycle /><strong>Chất thải</strong><span>Giảm thiểu & tái sử dụng</span></div>
          <span className="cycle-arrow" aria-hidden="true">→</span>
          <div><Factory /><strong>Năng lượng</strong><span>Sử dụng hiệu quả</span></div>
        </div>
      </div>
    </section>

    <section className="esg-wrap esg-metrics" id="chi-so">
      <span className="esg-label">Minh bạch thông tin</span><h2>Chỉ số <em>ESG</em></h2>
      <p>Chỉ số được công bố kèm mục tiêu, kết quả thực tế, kỳ báo cáo và nguồn.</p>
      {!metrics ? <p role="alert">Không thể tải chỉ số ESG lúc này. Vui lòng thử lại sau.</p> :
        metrics.items.length === 0 ? <p>Chỉ số ESG đang được cập nhật.</p> :
        <div className="metric-grid">{metrics.items.map((metric) => <article key={metric.id}>
          <span>{metric.pillar} / Chỉ số</span><h3>{metric.name}</h3>
          <dl><div><dt>Mục tiêu</dt><dd>{metric.target || "Đang cập nhật"}</dd></div>
            <div><dt>Thực tế</dt><dd>{metric.actual || "Đang cập nhật"}</dd></div>
            <div><dt>Kỳ báo cáo</dt><dd>{metric.reportingPeriod || "Đang cập nhật"}</dd></div>
            <div><dt>Nguồn</dt><dd>{metric.source || "Đang cập nhật"}</dd></div></dl>
        </article>)}</div>}
      {metrics && (page > 1 || metrics.total > metrics.pageSize) && <nav className="esg-pagination" aria-label="Phân trang chỉ số ESG">
        {page > 1 && <Link href={`/esg?page=${page - 1}#chi-so`}>← Trang trước</Link>}
        <span>Trang {page}</span>
        {page * metrics.pageSize < metrics.total && <Link href={`/esg?page=${page + 1}#chi-so`}>Trang sau →</Link>}
      </nav>}
    </section>

    <section className="esg-roadmap">
      <div className="esg-wrap"><span className="esg-label">Lộ trình</span><h2>Hướng đến <em>giá trị bền vững</em></h2>
        <ol><li><strong>Định hướng</strong><span>Đang cập nhật</span></li><li><strong>Triển khai</strong><span>Đang cập nhật</span></li><li><strong>Đo lường & báo cáo</strong><span>Đang cập nhật</span></li></ol>
      </div>
    </section>

    <section className="esg-wrap esg-sdg">
      <span className="esg-label">Mục tiêu hướng tới</span><h2>Kết nối với các <em>mục tiêu SDG</em></h2>
      <p>Dự án định hướng đóng góp vào các Mục tiêu Phát triển Bền vững của Liên Hợp Quốc, không hàm ý đã đạt chứng nhận hoặc kết quả cụ thể.</p>
      <div>{["6 · Nước sạch", "8 · Việc làm bền vững", "9 · Công nghiệp & hạ tầng", "11 · Đô thị bền vững", "12 · Sản xuất có trách nhiệm", "13 · Hành động khí hậu"].map((item) => <span key={item}>{item}</span>)}</div>
    </section>

    <section className="esg-docs"><div className="esg-wrap"><span className="esg-label">Thư viện tài liệu</span><h2>Tài liệu & báo cáo</h2><EsgDocuments /><Link className="primary-btn" href="/#lien-he">Liên hệ tìm hiểu →</Link></div></section>
  </main>;
}
