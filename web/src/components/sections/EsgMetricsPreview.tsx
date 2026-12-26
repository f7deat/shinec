"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";

type Metric = {
  id: number;
  name: string;
  pillar: string;
  target: string | null;
  actual: string | null;
  reportingPeriod: string | null;
  source: string | null;
};

type MetricPage = { items: Metric[]; total: number; pageSize: number };

const pillarTabs = [
  { id: "ALL", label: "Tất cả chỉ số" },
  { id: "E", label: "E · Môi trường" },
  { id: "S", label: "S · Xã hội" },
  { id: "G", label: "G · Quản trị" },
] as const;

export default function EsgMetricsPreview() {
  const [data, setData] = useState<MetricPage | null>(null);
  const [pillar, setPillar] = useState<string>("ALL");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/v1/esg-metrics?page=1", { cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) return;
        setData((await res.json()) as MetricPage);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const items = useMemo(() => {
    if (!data) return [];
    if (pillar === "ALL") return data.items.slice(0, 6);
    return data.items.filter((m) => m.pillar === pillar);
  }, [data, pillar]);

  if (!data || data.items.length === 0) return null;

  return (
    <div className="esg-metrics-preview">
      <div className="esg-metrics-head">
        <div>
          <span className="panel-kicker">CHỈ SỐ ESG CÔNG BỐ</span>
          <h3>Cam kết đo lường &amp; minh bạch</h3>
        </div>
        <div className="filter-pills" role="tablist" aria-label="Lọc chỉ số theo trụ cột ESG">
          {pillarTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={pillar === tab.id}
              className={pillar === tab.id ? "filter-pill is-active" : "filter-pill"}
              onClick={() => setPillar(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="esg-metrics-grid">
        {items.map((metric, index) => (
          <motion.article
            key={metric.id}
            className="esg-metric-card"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
          >
            <span className="esg-metric-pillar">Trụ cột {metric.pillar}</span>
            <h4>{metric.name}</h4>
            <dl>
              <div>
                <dt>Mục tiêu</dt>
                <dd>{metric.target || "Đang cập nhật"}</dd>
              </div>
              <div>
                <dt>Hiện trạng</dt>
                <dd>{metric.actual || "Đang cập nhật"}</dd>
              </div>
              <div>
                <dt>Nguồn</dt>
                <dd>{metric.source || "Đang cập nhật"}</dd>
              </div>
            </dl>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
