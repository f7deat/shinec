"use client";

import { useCallback, useEffect, useState } from "react";
import { Inbox } from "lucide-react";
import { apiMutation } from "@/lib/api";

type Lead = {
  id: number; name: string; company: string | null; email: string; phone: string;
  industry: string | null; area: string | null; expectedTime: string | null; message: string | null;
  status: string; assignedToEmail: string | null; notes: string | null; handlingVersion: string; createdAt: string;
};
type LeadPage = { items: Lead[]; total: number; pageSize: number };

function LeadRow({ lead, busy, onStatus, onSave }: {
  lead: Lead; busy: boolean;
  onStatus: (id: number, status: string) => Promise<void>;
  onSave: (lead: Lead, email: string, notes: string) => Promise<boolean>;
}) {
  const [editing, setEditing] = useState(false);
  const [email, setEmail] = useState(lead.assignedToEmail ?? "");
  const [notes, setNotes] = useState(lead.notes ?? "");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (await onSave(lead, email, notes)) setEditing(false);
  }

  function startEditing() {
    setEmail(lead.assignedToEmail ?? "");
    setNotes(lead.notes ?? "");
    setEditing(true);
  }

  return <tr>
    <td><strong>{lead.name}</strong><br />{lead.company || "Đang cập nhật"}<br />{lead.email}<br />{lead.phone}</td>
    <td>{lead.industry || "Đang cập nhật"}<br />Diện tích: {lead.area || "Đang cập nhật"}<br />Dự kiến: {lead.expectedTime || "Đang cập nhật"}<br />{lead.message}</td>
    <td><label><span className="sr-only">Trạng thái của {lead.name} #{lead.id}</span><select disabled={busy || editing} value={lead.status} onChange={(event) => onStatus(lead.id, event.target.value)}>
      <option>Mới</option><option>Đang xử lý</option><option>Hoàn thành</option>
    </select></label><br /><small>{new Date(lead.createdAt).toLocaleDateString("vi-VN")}</small></td>
    <td>
      {editing ? <form className="lead-edit" onSubmit={submit}>
        <label>Email người phụ trách<input type="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Để trống nếu chưa phân công" /></label>
        <label>Ghi chú<textarea maxLength={4000} rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} /></label>
        <div className="post-actions"><button disabled={busy} type="submit">Lưu</button><button type="button" onClick={() => setEditing(false)}>Hủy</button></div>
      </form> : <>
        <div>{lead.assignedToEmail || "Chưa phân công"}</div>
        {lead.notes && <details><summary>Xem ghi chú</summary><p className="lead-notes">{lead.notes}</p></details>}
        <button className="lead-edit-button" disabled={busy} onClick={startEditing}>Phân công / ghi chú<span className="sr-only"> cho {lead.name} #{lead.id}</span></button>
      </>}
    </td>
  </tr>;
}

export default function LeadManager() {
  const [leads, setLeads] = useState<LeadPage | null>(null);
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loadLeads = useCallback(async (pageNumber: number) => {
    const response = await fetch(`/api/v1/leads?page=${pageNumber}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Không thể tải yêu cầu tư vấn.");
    setLeads(await response.json() as LeadPage);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/v1/leads?page=${page}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setLeads(await response.json() as LeadPage);
        setError("");
      })
      .catch(() => { if (!controller.signal.aborted) setError("Không thể tải yêu cầu tư vấn."); });
    return () => controller.abort();
  }, [page, reload]);

  async function updateStatus(id: number, status: string) {
    setError("");
    setBusy(true);
    try {
      const response = await apiMutation(`/api/v1/leads/${id}/status`, "PATCH", { status });
      if (!response.ok) throw new Error(response.status === 409
        ? "Dữ liệu đã thay đổi. Hãy làm mới danh sách."
        : "Không thể cập nhật trạng thái.");
      await loadLeads(page);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
    } finally { setBusy(false); }
  }

  async function saveHandling(lead: Lead, email: string, notes: string): Promise<boolean> {
    setError("");
    setBusy(true);
    try {
      const response = await apiMutation(`/api/v1/leads/${lead.id}/handling`, "PATCH", {
        assignedToEmail: email.trim() || null, notes, handlingVersion: lead.handlingVersion,
      });
      if (!response.ok) throw new Error(response.status === 409
        ? "Dữ liệu đã thay đổi. Hãy làm mới danh sách và kiểm tra lại trước khi lưu."
        : response.status === 400
          ? "Người phụ trách phải là tài khoản Admin hoặc Sales hợp lệ."
          : "Không thể lưu thông tin xử lý.");
      await loadLeads(page);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
      return false;
    } finally { setBusy(false); }
  }

  async function exportLeads() {
    setError("");
    setBusy(true);
    try {
      const response = await apiMutation("/api/v1/leads/export", "POST");
      if (!response.ok) throw new Error("Không thể xuất Excel.");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "yeu-cau-tu-van.xlsx";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
    } finally { setBusy(false); }
  }

  return <>
    {error && <p role="alert" className="admin-error">{error}</p>}
    <section className="lead-table" id="leads">
      <div className="table-head"><h2>Danh sách ({leads?.total ?? "..."})</h2>
        <div className="post-actions"><button disabled={busy} onClick={() => setReload((value) => value + 1)}>Làm mới</button><button disabled={busy} onClick={exportLeads}>Xuất Excel</button></div>
      </div>
      {!leads ? <p className="admin-message">{error ? "Không thể tải dữ liệu." : "Đang tải dữ liệu..."}</p> : leads.items.length === 0 ? (
        <div className="empty-state"><Inbox /><strong>Chưa có yêu cầu tư vấn</strong></div>
      ) : <table>
        <thead><tr><th>Khách hàng</th><th>Nhu cầu</th><th>Trạng thái</th><th>Phụ trách / ghi chú</th></tr></thead>
        <tbody>{leads.items.map((lead) => <LeadRow key={`${lead.id}-${reload}`} lead={lead} busy={busy} onStatus={updateStatus} onSave={saveHandling} />)}</tbody>
      </table>}
      {leads && <div className="admin-pagination"><button disabled={page === 1 || busy} onClick={() => { setLeads(null); setPage(page - 1); }}>Trước</button><span>Trang {page}</span><button disabled={page * leads.pageSize >= leads.total || busy} onClick={() => { setLeads(null); setPage(page + 1); }}>Sau</button></div>}
    </section>
  </>;
}
