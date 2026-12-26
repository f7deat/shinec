"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

type Plot = { id: number; name: string; area: string | null; purpose: string | null; status: string };
type PlotPage = { items: Plot[]; total: number; pageSize: number };

export default function LandPlotExplorer() {
  const [data, setData] = useState<PlotPage | null>(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/v1/land-plots?page=${page}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setData(await response.json() as PlotPage);
        setError("");
      })
      .catch(() => { if (!controller.signal.aborted) setError("Không thể tải thông tin phân khu lúc này."); });
    return () => controller.abort();
  }, [page]);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Đang tải thông tin phân khu...</p>;
  const selected = data.items.find((plot) => plot.id === selectedId) ?? data.items[0];
  return <>
    <p>Bản vẽ mặt bằng chính thức đang cập nhật. Chọn phân khu được công bố để xem thông tin.</p>
    {selected ? <div className="land-explorer">
      <div className="land-choices" aria-label="Danh sách phân khu">
        {data.items.map((plot) => <button key={plot.id} type="button" aria-pressed={plot.id === selected.id} onClick={() => setSelectedId(plot.id)}>
          <strong>{plot.name}</strong><span>{plot.status}</span><ArrowRight size={17} />
        </button>)}
      </div>
      <div className="land-details" aria-live="polite">
        <span>Thông tin phân khu</span><h3>{selected.name}</h3>
        <dl><div><dt>Diện tích</dt><dd>{selected.area || "Đang cập nhật"}</dd></div>
          <div><dt>Công năng</dt><dd>{selected.purpose || "Đang cập nhật"}</dd></div>
          <div><dt>Trạng thái</dt><dd>{selected.status}</dd></div></dl>
        <a className="primary-btn" href="#lien-he">Yêu cầu tư vấn <ArrowRight size={17} /></a>
      </div>
    </div> : <><p>Thông tin phân khu đang được cập nhật.</p><a className="primary-btn" href="#lien-he">Yêu cầu tư vấn <ArrowRight size={17} /></a></>}
    <div className="land-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button></div>
  </>;
}
