"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

type Post = { title: string; slug: string; summary: string; category: string; publishedAt: string };
type PostPage = { items: Post[]; total: number; pageSize: number };

export default function NewsList({ compact = false }: { compact?: boolean }) {
  const [data, setData] = useState<PostPage | null>(null);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), category, search: query });
    fetch(`/api/v1/posts?${params}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setData(await response.json() as PostPage);
        setError("");
      })
      .catch(() => { if (!controller.signal.aborted) setError("Không thể tải tin tức lúc này."); });
    return () => controller.abort();
  }, [page, category, query]);

  return (
    <>
      {!compact && <form className="news-filter" onSubmit={(event) => { event.preventDefault(); setPage(1); setQuery(search); }}>
        <label>Tìm kiếm<input value={search} maxLength={120} onChange={(event) => setSearch(event.target.value)} /></label>
        <label>Danh mục<select value={category} onChange={(event) => { setPage(1); setCategory(event.target.value); }}>
          <option value="">Tất cả</option>{["Dự án", "Hoạt động", "ESG", "Tuyển dụng", "Thông báo"].map((item) => <option key={item}>{item}</option>)}
        </select></label>
        <button type="submit">Tìm kiếm</button>
      </form>}
      {error ? <p role="alert">{error}</p> : !data ? <p>Đang tải tin tức...</p> : data.items.length === 0 ? <p>Chưa có tin tức được xuất bản.</p> : (
        <div className="news-grid">
          {(compact ? data.items.slice(0, 3) : data.items).map((post, index) => (
            <motion.article
              className="news-text-card"
              key={post.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <span>{post.category} · {new Date(post.publishedAt).toLocaleDateString("vi-VN")}</span>
              <h3><Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.summary}</p>
              <Link href={`/tin-tuc/${post.slug}`}>Xem chi tiết →</Link>
            </motion.article>
          ))}
        </div>
      )}
      {!compact && data && <div className="news-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button></div>}
    </>
  );
}
