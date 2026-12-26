"use client";

import { useState } from "react";
import { useAdminCollection } from "./useAdminCollection";

type EsgDocument = { id: number; title: string; createdAt: string; published: boolean };
const emptyDocument = { title: "", published: false };

export default function EsgDocumentManager() {
  const { data, page, setPage, error, busy, save, remove } = useAdminCollection<EsgDocument>("/api/v1/esg-documents", "tài liệu ESG");
  const [editing, setEditing] = useState<EsgDocument | null>(null);
  const document = editing ?? emptyDocument;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const published = values.has("published");
    values.set("published", String(published));
    const success = await save(editing?.id, editing ? { title: values.get("title"), published } : values);
    if (success) { form.reset(); setEditing(null); }
  }

  async function deleteItem(id: number) {
    if (window.confirm("Chuyển tài liệu này vào trạng thái đã xóa?") && await remove(id)) setEditing(null);
  }

  return <div className="post-manager">
    {error && <p className="admin-error" role="alert">{error}</p>}
    <form className="post-form" onSubmit={submit} key={editing?.id ?? "new"}>
      <h2>{editing ? "Sửa tài liệu ESG" : "Tải tài liệu ESG"}</h2>
      <label>Tên tài liệu<input name="title" defaultValue={document.title} maxLength={200} required /></label>
      {!editing && <label>Tệp PDF (tối đa 5 MiB)<input name="file" type="file" accept=".pdf,application/pdf" required /></label>}
      {editing && <p>Để thay tệp, hãy tải tài liệu mới và xóa hoặc ngừng xuất bản tài liệu cũ.</p>}
      <label className="publish-option"><input name="published" type="checkbox" defaultChecked={document.published} /> Xuất bản</label>
      <div className="post-actions"><button disabled={busy} type="submit">Lưu tài liệu</button>{editing && <button type="button" onClick={() => setEditing(null)}>Hủy sửa</button>}</div>
    </form>
    <section className="post-list"><h2>Tài liệu ESG ({data?.total ?? "..."})</h2>
      {!data && !error && <p>Đang tải dữ liệu...</p>}
      {data?.items.length === 0 && <p>Chưa có tài liệu ESG.</p>}
      {data?.items.map((item) => <article key={item.id}>
        <div><strong>{item.title}</strong><p>{item.published ? "Đã xuất bản" : "Bản nháp"} · {new Date(item.createdAt).toLocaleDateString("vi-VN")}</p></div>
        <div className="post-actions"><button disabled={busy} onClick={() => setEditing(item)}>Sửa</button><button disabled={busy} onClick={() => deleteItem(item.id)}>Xóa</button></div>
      </article>)}
      {data && <div className="admin-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button></div>}
    </section>
  </div>;
}
