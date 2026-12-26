"use client";

import { useState } from "react";
import { useAdminCollection } from "./useAdminCollection";

type Metric = {
  id: number; name: string; pillar: string; target: string | null;
  actual: string | null; reportingPeriod: string | null; source: string | null; published: boolean;
};
const emptyMetric = { name: "", pillar: "E", target: "", actual: "", reportingPeriod: "", source: "", published: false };

export default function EsgMetricManager() {
  const { data, page, setPage, error, busy, save, remove } = useAdminCollection<Metric>("/api/v1/esg-metrics", "chỉ số ESG");
  const [editing, setEditing] = useState<Metric | null>(null);
  const metric = editing ?? emptyMetric;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const success = await save(editing?.id, {
      name: values.get("name"), pillar: values.get("pillar"), target: values.get("target"),
      actual: values.get("actual"), reportingPeriod: values.get("reportingPeriod"),
      source: values.get("source"), published: values.has("published"),
    });
    if (success) { form.reset(); setEditing(null); }
  }

  async function deleteItem(id: number) {
    if (window.confirm("Chuyển chỉ số này vào trạng thái đã xóa?") && await remove(id)) setEditing(null);
  }

  return <div className="post-manager">
    {error && <p className="admin-error" role="alert">{error}</p>}
    <form className="post-form" onSubmit={submit} key={editing?.id ?? "new"}>
      <h2>{editing ? "Sửa chỉ số ESG" : "Tạo chỉ số ESG"}</h2>
      <p>Để trống các thông tin chưa có; website sẽ hiển thị “Đang cập nhật”.</p>
      <label>Tên chỉ số<input name="name" defaultValue={metric.name} maxLength={200} required /></label>
      <label>Trụ cột<select name="pillar" defaultValue={metric.pillar}><option value="E">E – Môi trường</option><option value="S">S – Xã hội</option><option value="G">G – Quản trị</option></select></label>
      <label>Mục tiêu<input name="target" defaultValue={metric.target ?? ""} maxLength={120} /></label>
      <label>Thực tế<input name="actual" defaultValue={metric.actual ?? ""} maxLength={120} /></label>
      <label>Kỳ báo cáo<input name="reportingPeriod" defaultValue={metric.reportingPeriod ?? ""} maxLength={120} /></label>
      <label>Nguồn<input name="source" defaultValue={metric.source ?? ""} maxLength={300} /></label>
      <label className="publish-option"><input name="published" type="checkbox" defaultChecked={metric.published} /> Xuất bản</label>
      <div className="post-actions"><button disabled={busy} type="submit">Lưu chỉ số</button>{editing && <button type="button" onClick={() => setEditing(null)}>Hủy sửa</button>}</div>
    </form>
    <section className="post-list"><h2>Chỉ số ESG ({data?.total ?? "..."})</h2>
      {!data && !error && <p>Đang tải dữ liệu...</p>}
      {data?.items.length === 0 && <p>Chưa có chỉ số ESG.</p>}
      {data?.items.map((item) => <article key={item.id}>
        <div><strong>{item.name}</strong><p>{item.pillar} · {item.published ? "Đã xuất bản" : "Bản nháp"}</p></div>
        <div className="post-actions"><button disabled={busy} onClick={() => setEditing(item)}>Sửa</button><button disabled={busy} onClick={() => deleteItem(item.id)}>Xóa</button></div>
      </article>)}
      {data && <div className="admin-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button></div>}
    </section>
  </div>;
}
