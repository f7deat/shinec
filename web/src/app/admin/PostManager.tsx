"use client";

import { useEffect, useState } from "react";
import { apiMutation } from "@/lib/api";

type Post = {
  id: number;
  title: string;
  slug: string;
  summary: string;
  body: string;
  category: string;
  published: boolean;
};
type Page = { items: Post[]; total: number; pageSize: number };
const emptyPost = { title: "", slug: "", summary: "", body: "", category: "Dự án", published: false };

export default function PostManager() {
  const [data, setData] = useState<Page | null>(null);
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState<Post | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/v1/posts/manage/all?page=${page}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Không thể tải bài viết.");
        setData(await response.json() as Page);
      })
      .catch(() => { if (!controller.signal.aborted) setError("Không thể tải bài viết."); });
    return () => controller.abort();
  }, [page, version]);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setError("");
    setBusy(true);
    try {
      const response = await apiMutation(editing ? `/api/v1/posts/${editing.id}` : "/api/v1/posts",
        editing ? "PUT" : "POST", {
          title: values.get("title"), slug: values.get("slug"), summary: values.get("summary"),
          body: values.get("body"), category: values.get("category"), published: values.get("published") === "on",
        });
      if (!response.ok) throw new Error(response.status === 409 ? "Slug đã tồn tại." : "Không thể lưu bài viết. Kiểm tra slug và nội dung.");
      setEditing(null);
      form.reset();
      setPage(1);
      setVersion((previous) => previous + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: number) {
    if (!window.confirm("Chuyển bài viết này vào trạng thái đã xóa?")) return;
    setError("");
    setBusy(true);
    try {
      const response = await apiMutation(`/api/v1/posts/${id}`, "DELETE");
      if (!response.ok) throw new Error("Không thể xóa bài viết.");
      setEditing(null);
      setVersion((previous) => previous + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
    } finally {
      setBusy(false);
    }
  }

  const post = editing ?? emptyPost;
  return (
    <div className="post-manager">
      {error && <p className="admin-error" role="alert">{error}</p>}
      <form className="post-form" onSubmit={save} key={editing?.id ?? "new"}>
        <h2>{editing ? "Sửa bài viết" : "Tạo bài viết"}</h2>
        <label>Tiêu đề<input name="title" defaultValue={post.title} maxLength={200} required /></label>
        <label>Slug (chữ thường không dấu, ngăn cách bằng dấu gạch ngang)<input name="slug" defaultValue={post.slug} maxLength={160} pattern="[a-z0-9]+(-[a-z0-9]+)*" required /></label>
        <label>Danh mục<select name="category" defaultValue={post.category}>{["Dự án", "Hoạt động", "ESG", "Tuyển dụng", "Thông báo"].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Tóm tắt<textarea name="summary" defaultValue={post.summary} maxLength={500} required rows={2} /></label>
        <label>Nội dung (văn bản thuần)<textarea name="body" defaultValue={post.body} maxLength={50000} required rows={8} /></label>
        <label className="publish-option"><input name="published" type="checkbox" defaultChecked={post.published} /> Xuất bản</label>
        <div className="post-actions"><button disabled={busy} type="submit">Lưu bài viết</button>{editing && <button type="button" onClick={() => setEditing(null)}>Hủy sửa</button>}</div>
      </form>
      <section className="post-list">
        <h2>Bài viết ({data?.total ?? "..."})</h2>
        {data?.items.length === 0 && <p>Chưa có bài viết.</p>}
        {data?.items.map((item) => <article key={item.id}>
          <div><strong>{item.title}</strong><p>{item.category} · {item.published ? "Đã xuất bản" : "Bản nháp"}</p></div>
          <div className="post-actions"><button disabled={busy} onClick={() => setEditing(item)}>Sửa</button><button disabled={busy} onClick={() => remove(item.id)}>Xóa</button></div>
        </article>)}
        {data && <div className="admin-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button></div>}
      </section>
    </div>
  );
}
