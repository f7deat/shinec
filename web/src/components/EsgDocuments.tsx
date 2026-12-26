"use client";

import { useEffect, useState } from "react";

type Document = { id: number; title: string; createdAt: string };
type DocumentPage = { items: Document[]; total: number; pageSize: number };

export default function EsgDocuments() {
  const [data, setData] = useState<DocumentPage | null>(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/v1/esg-documents?page=${page}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setData(await response.json() as DocumentPage);
        setError("");
      })
      .catch(() => { if (!controller.signal.aborted) setError("Không thể tải danh sách tài liệu lúc này."); });
    return () => controller.abort();
  }, [page]);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Đang tải tài liệu...</p>;
  return <>
    {data.items.length === 0 ? <p>Tài liệu PDF đang được cập nhật.</p> : <ul className="esg-document-list">{data.items.map((item) => <li key={item.id}>
      <span>{item.title}</span><a href={`/api/v1/esg-documents/${item.id}/download`}>Tải PDF ↓</a>
    </li>)}</ul>}
    <div className="news-pagination"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button><span>Trang {page}</span><button disabled={page * data.pageSize >= data.total} onClick={() => setPage(page + 1)}>Sau</button></div>
  </>;
}
