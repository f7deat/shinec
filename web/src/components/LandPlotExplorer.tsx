"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  fetchLandPlotsWithFallback,
  type LandPlotItem,
  type PageResult,
} from "@/lib/public-data";

const statusFilters = ["Tất cả", "Sẵn sàng cho thuê", "Theo quy hoạch"] as const;

export default function LandPlotExplorer({
  onOpenQuote,
}: {
  onOpenQuote?: (subject?: string) => void;
}) {
  const [data, setData] = useState<PageResult<LandPlotItem> | null>(null);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("Tất cả");

  useEffect(() => {
    const controller = new AbortController();
    fetchLandPlotsWithFallback(page, controller.signal)
      .then((result) => setData(result))
      .catch(() => {});
    return () => controller.abort();
  }, [page]);

  const filteredItems = useMemo(() => {
    if (!data) return [];
    if (statusFilter === "Tất cả") return data.items;
    return data.items.filter((plot) => plot.status === statusFilter);
  }, [data, statusFilter]);

  if (!data) {
    return (
      <p className="mt-4 text-sm text-emerald-100/80">Đang tải thông tin phân khu...</p>
    );
  }

  const selected =
    filteredItems.find((plot) => plot.id === selectedId) ?? filteredItems[0];

  return (
    <>
      <div className="land-header-row">
        <p>
          Chọn từng phân khu chức năng được đồng bộ từ{" "}
          {data.source === "api" ? "cơ sở dữ liệu .NET Core / EF Core" : "bộ dữ liệu seed quy hoạch"}{" "}
          để xem diện tích và công năng.
        </p>
        <div className="land-status-pills" role="tablist" aria-label="Lọc trạng thái phân khu">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={statusFilter === status}
              className={statusFilter === status ? "land-pill is-active" : "land-pill"}
              onClick={() => {
                setStatusFilter(status);
                setSelectedId(null);
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {selected ? (
        <div className="land-explorer">
          <div className="land-choices" aria-label="Danh sách phân khu">
            {filteredItems.map((plot) => (
              <button
                key={plot.id}
                type="button"
                aria-pressed={plot.id === selected.id}
                onClick={() => setSelectedId(plot.id)}
              >
                <strong>{plot.name}</strong>
                <span>
                  {plot.status}
                  {plot.area ? ` · ${plot.area}` : ""}
                </span>
                <ArrowRight size={17} />
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              className="land-details"
              aria-live="polite"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22 }}
            >
              <span>Thông tin phân khu</span>
              <h3>{selected.name}</h3>
              <dl>
                <div>
                  <dt>Diện tích</dt>
                  <dd>{selected.area || "Đang cập nhật"}</dd>
                </div>
                <div>
                  <dt>Công năng</dt>
                  <dd>{selected.purpose || "Đang cập nhật"}</dd>
                </div>
                <div>
                  <dt>Trạng thái</dt>
                  <dd>{selected.status}</dd>
                </div>
              </dl>
              {onOpenQuote ? (
                <button
                  type="button"
                  onClick={() => onOpenQuote(`Phân khu: ${selected.name}`)}
                  className="primary-btn"
                >
                  Yêu cầu tư vấn phân khu <ArrowRight size={17} />
                </button>
              ) : (
                <a className="primary-btn" href="#lien-he">
                  Yêu cầu tư vấn phân khu <ArrowRight size={17} />
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className="mt-6">
          <p className="text-sm text-emerald-100/90">
            Không có phân khu nào ở trạng thái này.
          </p>
        </div>
      )}

      {data.total > data.pageSize && (
        <div className="land-pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Trước
          </button>
          <span>Trang {page}</span>
          <button
            disabled={page * data.pageSize >= data.total}
            onClick={() => setPage(page + 1)}
          >
            Sau
          </button>
        </div>
      )}
    </>
  );
}
