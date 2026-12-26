"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

type Service = { name: string; slug: string; summary: string | null; status: string };
type ServicePage = { items: Service[]; total: number; pageSize: number };

export default function ServiceList({ compact = false }: { compact?: boolean }) {
  const [data, setData] = useState<ServicePage | null>(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/v1/services?page=${page}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setData(await response.json() as ServicePage);
        setError("");
      })
      .catch(() => { if (!controller.signal.aborted) setError("Không thể tải sản phẩm và dịch vụ lúc này."); });
    return () => controller.abort();
  }, [page]);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Đang tải sản phẩm và dịch vụ...</p>;
  return <>
    {data.items.length === 0 ? <p>Thông tin sản phẩm và dịch vụ đang được cập nhật.</p> : <div className="service-list">
      {(compact ? data.items.slice(0, 4) : data.items).map((service, index) => (
        <Link className="service-list-card" key={service.slug} href={`/dich-vu/${service.slug}`}>
          <span className="service-number">{String(index + 1 + (page - 1) * data.pageSize).padStart(2, "0")}</span>
          <span className="service-status">{service.status}</span>
          <h3>{service.name}</h3>
          <p>{service.summary || "Thông tin chi tiết đang được cập nhật."}</p>
          <span className="service-more">Xem chi tiết <ArrowRight size={16} /></span>
        </Link>
      ))}
    </div>}
    {!compact && <div className="news-pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button>
      <span>Trang {page}</span>
      <button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button>
    </div>}
  </>;
}
