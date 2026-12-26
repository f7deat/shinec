"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  fetchPostsWithFallback,
  type PageResult,
  type PostItem,
} from "@/lib/public-data";

export default function NewsList({ compact = false }: { compact?: boolean }) {
  const [data, setData] = useState<PageResult<PostItem> | null>(null);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    fetchPostsWithFallback(page, category, query, controller.signal)
      .then((result) => setData(result))
      .catch(() => {});
    return () => controller.abort();
  }, [page, category, query]);

  return (
    <>
      {!compact && (
        <form
          className="news-filter"
          onSubmit={(event) => {
            event.preventDefault();
            setPage(1);
            setQuery(search);
          }}
        >
          <label>
            Tìm kiếm
            <input
              value={search}
              maxLength={120}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label>
            Danh mục
            <select
              value={category}
              onChange={(event) => {
                setPage(1);
                setCategory(event.target.value);
              }}
            >
              <option value="">Tất cả</option>
              {["Dự án", "Hoạt động", "ESG", "Tuyển dụng", "Thông báo"].map(
                (item) => (
                  <option key={item}>{item}</option>
                )
              )}
            </select>
          </label>
          <button type="submit">Tìm kiếm</button>
        </form>
      )}
      {!data ? (
        <div className="news-grid" aria-busy="true">
          {[1, 2, 3].map((n) => (
            <div key={n} className="skeleton-card" />
          ))}
        </div>
      ) : data.items.length === 0 ? (
        <p className="mt-6 text-sm text-slate-600">Chưa có tin tức phù hợp.</p>
      ) : (
        <div className="news-grid">
          {(compact ? data.items.slice(0, 3) : data.items).map((post, index) => (
            <motion.article
              className="news-text-card"
              key={post.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <span>
                {post.category} ·{" "}
                {new Date(post.publishedAt).toLocaleDateString("vi-VN")}
              </span>
              <h3>
                <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.summary}</p>
              <Link
                href={`/tin-tuc/${post.slug}`}
                className="inline-flex items-center gap-1.5"
              >
                Xem chi tiết <ArrowRight size={14} />
              </Link>
            </motion.article>
          ))}
        </div>
      )}
      {!compact && data && data.total > data.pageSize && (
        <div className="news-pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Trước
          </button>
          <span>Trang {page}</span>
          <button
            disabled={page * data.pageSize >= data.total}
            onClick={() => setPage(page + 1)}
          >
            Sau
          </button>
        </div>
      )}
    </>
  );
}
