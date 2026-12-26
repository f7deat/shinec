"use client";

import { useState } from "react";
import { useAdminCollection } from "./useAdminCollection";

type LandPlot = { id: number; name: string; area: string | null; purpose: string | null; status: string; published: boolean };
const emptyPlot = { name: "", area: "", purpose: "", status: "Đang cập nhật", published: false };

export default function LandPlotManager() {
  const { data, page, setPage, error, busy, save, remove } = useAdminCollection<LandPlot>("/api/v1/land-plots", "phân khu");
  const [editing, setEditing] = useState<LandPlot | null>(null);
  const plot = editing ?? emptyPlot;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const success = await save(editing?.id, {
      name: values.get("name"), area: values.get("area"), purpose: values.get("purpose"),
      status: values.get("status"), published: values.has("published"),
    });
    if (success) { form.reset(); setEditing(null); }
  }

  async function deleteItem(id: number) {
    if (window.confirm("Chuyển phân khu này vào trạng thái đã xóa?") && await remove(id)) setEditing(null);
  }

  return <div className="post-manager">
    {error && <p className="admin-error" role="alert">{error}</p>}
    <form className="post-form" onSubmit={submit} key={editing?.id ?? "new"}>
      <h2>{editing ? "Sửa phân khu" : "Tạo phân khu"}</h2>
      <p>Chỉ công bố thông tin đã được phê duyệt; để trống trường chưa có dữ liệu.</p>
      <label>Tên phân khu<input name="name" defaultValue={plot.name} maxLength={200} required /></label>
      <label>Diện tích<input name="area" defaultValue={plot.area ?? ""} maxLength={120} placeholder="Ví dụ: 1 ha" /></label>
      <label>Công năng<textarea name="purpose" defaultValue={plot.purpose ?? ""} maxLength={500} rows={3} /></label>
      <label>Trạng thái<select name="status" defaultValue={plot.status}><option>Đang cập nhật</option><option>Theo quy hoạch</option><option>Sẵn sàng cho thuê</option><option>Đã cho thuê</option></select></label>
      <label className="publish-option"><input name="published" type="checkbox" defaultChecked={plot.published} /> Xuất bản</label>
      <div className="post-actions"><button disabled={busy} type="submit">Lưu phân khu</button>{editing && <button type="button" onClick={() => setEditing(null)}>Hủy sửa</button>}</div>
    </form>
    <section className="post-list"><h2>Phân khu ({data?.total ?? "..."})</h2>
      {!data && !error && <p>Đang tải dữ liệu...</p>}
      {data?.items.length === 0 && <p>Chưa có phân khu.</p>}
      {data?.items.map((item) => <article key={item.id}>
        <div><strong>{item.name}</strong><p>{item.status} · {item.published ? "Đã xuất bản" : "Bản nháp"}</p></div>
        <div className="post-actions"><button disabled={busy} onClick={() => setEditing(item)}>Sửa</button><button disabled={busy} onClick={() => deleteItem(item.id)}>Xóa</button></div>
      </article>)}
      {data && <div className="admin-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button></div>}
    </section>
  </div>;
}
