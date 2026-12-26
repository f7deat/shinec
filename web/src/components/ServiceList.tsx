"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

type Service = { name: string; slug: string; summary: string | null; status: string };
type ServicePage = { items: Service[]; total: number; pageSize: number };

const filters = [
  { id: "all", label: "Tất cả" },
  { id: "land", label: "Đất công nghiệp" },
  { id: "factory", label: "Nhà xưởng & Văn phòng" },
  { id: "commercial", label: "Đất dịch vụ & Thương mại" },
  { id: "infra", label: "Hạ tầng & Hỗ trợ" },
] as const;

function matchesFilter(service: Service, filterId: string): boolean {
  if (filterId === "all") return true;
  const slug = service.slug.toLowerCase();
  if (filterId === "land") return slug.includes("dat-cong-nghiep");
  if (filterId === "factory") return slug.includes("nha-xuong") || slug.includes("khong-gian-lam-viec");
  if (filterId === "commercial") return slug.includes("dat-dich-vu") || slug.includes("thuong-mai") || slug.includes("logistics");
  return slug.includes("dien-nuoc") || slug.includes("pccc") || slug.includes("ho-tro");
}

export default function ServiceList({ compact = false }: { compact?: boolean }) {
  const [data, setData] = useState<ServicePage | null>(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/v1/services?page=${page}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setData((await response.json()) as ServicePage);
        setError("");
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("Không thể tải sản phẩm và dịch vụ lúc này.");
      });
    return () => controller.abort();
  }, [page]);

  const visibleItems = useMemo(() => {
    if (!data) return [];
    const filtered = data.items.filter((item) => matchesFilter(item, filter));
    return compact && filter === "all" ? filtered.slice(0, 6) : filtered;
  }, [data, filter, compact]);

  if (error) return <p role="alert">{error}</p>;
  if (!data) {
    return (
      <div className="service-list" aria-busy="true">
        {[1, 2, 3, 4].map((n) => (
          <div className="skeleton-card" key={n} />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="filter-pills" role="tablist" aria-label="Lọc loại hình bất động sản và dịch vụ">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={filter === item.id ? "filter-pill is-active" : "filter-pill"}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {visibleItems.length === 0 ? (
        <p>Chưa có hạng mục phù hợp với bộ lọc đã chọn.</p>
      ) : (
        <div className="service-list">
          {visibleItems.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              whileHover={{ y: -4 }}
            >
              <Link className="service-list-card" href={`/dich-vu/${service.slug}`}>
                <div className="service-card-top">
                  <span className="service-number">
                    {String(index + 1 + (page - 1) * data.pageSize).padStart(2, "0")}
                  </span>
                  <span className="service-status-pill">{service.status}</span>
                </div>
                <h3>{service.name}</h3>
                <p>{service.summary || "Thông tin chi tiết đang được cập nhật."}</p>
                <span className="service-more">
                  Xem chi tiết <ArrowRight size={16} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {!compact && (
        <div className="news-pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Trước
          </button>
          <span>Trang {page}</span>
          <button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>
            Sau
          </button>
        </div>
      )}
    </>
  );
}
