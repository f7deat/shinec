import Link from "next/link";
import ServiceList from "@/components/ServiceList";

export const metadata = { title: "Sản phẩm – Dịch vụ | Shinec Gia Lai", description: "Sản phẩm và dịch vụ tại Cụm công nghiệp số 2 Đak Đoa." };

export default function ServicesPage() {
  return <main className="article-page">
    <Link href="/">← Trang chủ</Link>
    <div className="section-kicker page-kicker">Cụm công nghiệp số 2 Đak Đoa</div>
    <h1>Sản phẩm – Dịch vụ</h1>
    <p>Thông tin về sản phẩm, dịch vụ và tình trạng triển khai được cập nhật theo từng hạng mục.</p>
    <ServiceList />
    <Link className="text-link" href="/#lien-he">Liên hệ tư vấn →</Link>
  </main>;
}
