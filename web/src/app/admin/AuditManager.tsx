"use client";

import { useEffect, useState } from "react";

type Audit = { id: number; action: string; entityId: number | null; createdAt: string; actorEmail: string | null; actorUserId: string };
type AuditPage = { items: Audit[]; total: number; pageSize: number };
const actions: Record<string, string> = {
  "lead.status.updated": "Cập nhật trạng thái",
  "lead.handling.updated": "Cập nhật người phụ trách / ghi chú",
  "lead.exported": "Xuất Excel",
};

export default function AuditManager() {
  const [data, setData] = useState<AuditPage | null>(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/v1/audit-logs?page=${page}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setData(await response.json() as AuditPage);
        setError("");
      })
      .catch(() => { if (!controller.signal.aborted) setError("Không thể tải nhật ký."); });
    return () => controller.abort();
  }, [page]);

  return <section className="lead-table audit-table">
    <div className="table-head"><h2>Nhật ký xử lý yêu cầu ({data?.total ?? "..."})</h2></div>
    {error ? <p role="alert" className="admin-error admin-message">{error}</p> : !data ? <p className="admin-message">Đang tải dữ liệu...</p> : data.items.length === 0 ? <p className="admin-message">Chưa có thao tác được ghi nhận.</p> :
      <table><thead><tr><th>Thời gian</th><th>Tài khoản</th><th>Thao tác</th><th>Mã yêu cầu</th></tr></thead>
        <tbody>{data.items.map((item) => <tr key={item.id}><td>{new Date(item.createdAt).toLocaleString("vi-VN")}</td><td>{item.actorEmail || item.actorUserId}</td><td>{actions[item.action] || item.action}</td><td>{item.entityId ?? "Tất cả"}</td></tr>)}</tbody>
      </table>}
    {data && <div className="admin-pagination"><button disabled={page === 1} onClick={() => { setData(null); setPage(page - 1); }}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => { setData(null); setPage(page + 1); }}>Sau</button></div>}
  </section>;
}
