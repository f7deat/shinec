"use client";

import { useState } from "react";
import { useAdminCollection } from "./useAdminCollection";

type Service = {
  id: number; name: string; slug: string; summary: string | null;
  description: string | null; status: string; published: boolean;
};
const emptyService = { name: "", slug: "", summary: "", description: "", status: "Theo quy hoạch", published: false };

export default function ServiceManager() {
  const { data, page, setPage, error, busy, save, remove } = useAdminCollection<Service>("/api/v1/services", "dịch vụ");
  const [editing, setEditing] = useState<Service | null>(null);
  const service = editing ?? emptyService;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const success = await save(editing?.id, {
      name: values.get("name"), slug: values.get("slug"), summary: values.get("summary"),
      description: values.get("description"), status: values.get("status"), published: values.has("published"),
    });
    if (success) { form.reset(); setEditing(null); }
  }

  async function deleteItem(id: number) {
    if (window.confirm("Chuyển dịch vụ này vào trạng thái đã xóa?") && await remove(id)) setEditing(null);
  }

  return <div className="post-manager">
    {error && <p className="admin-error" role="alert">{error}</p>}
    <form className="post-form" onSubmit={submit} key={editing?.id ?? "new"}>
      <h2>{editing ? "Sửa dịch vụ" : "Tạo dịch vụ"}</h2>
      <label>Tên dịch vụ<input name="name" defaultValue={service.name} maxLength={200} required /></label>
      <label>Slug (chữ thường không dấu, ngăn cách bằng dấu gạch ngang)<input name="slug" defaultValue={service.slug} maxLength={160} pattern="[a-z0-9]+(-[a-z0-9]+)*" required /></label>
      <label>Trạng thái<select name="status" defaultValue={service.status}><option>Theo quy hoạch</option><option>Đang cập nhật</option><option>Đang vận hành</option></select></label>
      <label>Tóm tắt<textarea name="summary" defaultValue={service.summary ?? ""} maxLength={500} rows={2} /></label>
      <label>Nội dung chi tiết (văn bản thuần)<textarea name="description" defaultValue={service.description ?? ""} maxLength={10000} rows={7} /></label>
      <label className="publish-option"><input name="published" type="checkbox" defaultChecked={service.published} /> Xuất bản</label>
      <div className="post-actions"><button disabled={busy} type="submit">Lưu dịch vụ</button>{editing && <button type="button" onClick={() => setEditing(null)}>Hủy sửa</button>}</div>
    </form>
    <section className="post-list"><h2>Dịch vụ ({data?.total ?? "..."})</h2>
      {!data && !error && <p>Đang tải dữ liệu...</p>}
      {data?.items.length === 0 && <p>Chưa có dịch vụ.</p>}
      {data?.items.map((item) => <article key={item.id}>
        <div><strong>{item.name}</strong><p>{item.status} · {item.published ? "Đã xuất bản" : "Bản nháp"}</p></div>
        <div className="post-actions"><button disabled={busy} onClick={() => setEditing(item)}>Sửa</button><button disabled={busy} onClick={() => deleteItem(item.id)}>Xóa</button></div>
      </article>)}
      {data && <div className="admin-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button></div>}
    </section>
  </div>;
}
