import Link from "next/link";
import NewsList from "@/components/NewsList";

export const metadata = { title: "Tin tức | Shinec Gia Lai", description: "Tin tức Cụm công nghiệp số 2 Đak Đoa." };

export default function NewsPage() {
  return <main className="article-page">
    <Link href="/">← Trang chủ</Link>
    <h1>Tin tức</h1>
    <NewsList />
  </main>;
}
