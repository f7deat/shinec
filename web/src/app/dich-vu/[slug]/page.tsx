import { notFound } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import type { Metadata } from "next";

type Service = { name: string; summary: string | null; description: string | null; status: string };
type Props = { params: Promise<{ slug: string }> };
export const instant = false;

async function getService(slug: string): Promise<Service | null> {
  await connection();
  const base = process.env.API_INTERNAL_URL || "http://localhost:5015";
  const response = await fetch(`${base}/api/v1/services/${encodeURIComponent(slug)}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Không thể tải thông tin dịch vụ.");
  return response.json() as Promise<Service>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService((await params).slug);
  return service ? { title: `${service.name} | Shinec Gia Lai`, description: service.summary || "Thông tin dịch vụ đang được cập nhật." } : {};
}

export default async function ServicePage({ params }: Props) {
  const service = await getService((await params).slug);
  if (!service) notFound();
  return <main className="article-page">
    <Link href="/dich-vu">← Sản phẩm – Dịch vụ</Link>
    <p className="service-detail-status">{service.status}</p>
    <h1>{service.name}</h1>
    <p><strong>{service.summary || "Thông tin đang được cập nhật."}</strong></p>
    <div className="article-body">{service.description || "Nội dung chi tiết đang được cập nhật."}</div>
    <Link className="primary-btn detail-cta" href="/#lien-he">Liên hệ tư vấn →</Link>
  </main>;
}
