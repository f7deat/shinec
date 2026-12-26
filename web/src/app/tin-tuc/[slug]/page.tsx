import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { connection } from "next/server";

type Article = { title: string; summary: string; body: string; category: string; publishedAt: string };
type Props = { params: Promise<{ slug: string }> };
export const instant = false;

async function getArticle(slug: string): Promise<Article | null> {
  await connection();
  const base = process.env.API_INTERNAL_URL || "http://localhost:5015";
  const response = await fetch(`${base}/api/v1/posts/${encodeURIComponent(slug)}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Không thể tải bài viết.");
  return response.json() as Promise<Article>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  return article ? { title: `${article.title} | Shinec Gia Lai`, description: article.summary } : {};
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  return <main className="article-page">
    <Link href="/tin-tuc">← Tin tức</Link>
    <p>{article.category} · {new Date(article.publishedAt).toLocaleDateString("vi-VN")}</p>
    <h1>{article.title}</h1>
    <p><strong>{article.summary}</strong></p>
    <div className="article-body">{article.body}</div>
    <p><Link href="/">Về trang chủ</Link></p>
  </main>;
}
