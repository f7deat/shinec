"use client";

import { useEffect, useState } from "react";
import { Inbox } from "lucide-react";
import Link from "next/link";
import { apiMutation } from "@/lib/api";
import PostManager from "./PostManager";
import ServiceManager from "./ServiceManager";
import EsgMetricManager from "./EsgMetricManager";
import EsgDocumentManager from "./EsgDocumentManager";
import LandPlotManager from "./LandPlotManager";
import LeadManager from "./LeadManager";
import AuditManager from "./AuditManager";
import "./admin.css";

type User = { email: string; roles: string[] };

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [section, setSection] = useState<"leads" | "posts" | "services" | "esg" | "documents" | "plots" | "audit">("leads");
  const canViewLeads = user?.roles.some((role) => role === "Admin" || role === "Sales") ?? false;
  const canEditPosts = user?.roles.some((role) => role === "Admin" || role === "Editor") ?? false;

  const canViewAudit = user?.roles.includes("Admin") ?? false;

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/v1/auth/me", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (response.status === 401) return;
        if (!response.ok) throw new Error("Không thể kiểm tra phiên đăng nhập.");
        setUser(await response.json() as User);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setBusy(true);
    try {
      const response = await apiMutation("/api/v1/auth/login", "POST", {
        email: data.get("email"), password: data.get("password"),
      });
      if (!response.ok) throw new Error(response.status === 429
        ? "Quá nhiều lần thử. Vui lòng thử lại sau."
        : "Không thể đăng nhập. Kiểm tra thông tin hoặc thử lại sau.");
      const me = await fetch("/api/v1/auth/me", { cache: "no-store" });
      if (!me.ok) throw new Error("Không thể tải phiên đăng nhập.");
      setUser(await me.json() as User);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setError("");
    try {
      const response = await apiMutation("/api/v1/auth/logout", "POST");
      if (!response.ok) throw new Error("Không thể đăng xuất.");
      setUser(null);
      setSection("leads");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
    }
  }

  if (loading) return <main className="admin-login"><p>Đang kiểm tra phiên đăng nhập...</p></main>;
  if (!user) return (
    <main className="admin-login">
      <form className="login-card" onSubmit={login}>
        <h1>Quản trị Shinec Gia Lai</h1>
        <label>Email<input name="email" type="email" required autoComplete="username" /></label>
        <label>Mật khẩu<input name="password" type="password" required autoComplete="current-password" /></label>
        {error && <p role="alert" className="admin-error">{error}</p>}
        <button disabled={busy} type="submit">{busy ? "Đang đăng nhập..." : "Đăng nhập"}</button>
        <Link href="/">Về trang chủ</Link>
      </form>
    </main>
  );

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><span>S</span><strong>SHINEC<small>GIA LAI</small></strong></div>
        <nav>
          {canViewLeads && <button className={section === "leads" ? "active" : ""} onClick={() => setSection("leads")}><Inbox /> Yêu cầu tư vấn</button>}
          {canEditPosts && <button className={section === "posts" ? "active" : ""} onClick={() => setSection("posts")}>Tin tức</button>}
          {canEditPosts && <button className={section === "services" ? "active" : ""} onClick={() => setSection("services")}>Dịch vụ</button>}
          {canEditPosts && <button className={section === "esg" ? "active" : ""} onClick={() => setSection("esg")}>Chỉ số ESG</button>}
          {canEditPosts && <button className={section === "documents" ? "active" : ""} onClick={() => setSection("documents")}>Tài liệu ESG</button>}
          {canEditPosts && <button className={section === "plots" ? "active" : ""} onClick={() => setSection("plots")}>Phân khu</button>}
          {canViewAudit && <button className={section === "audit" ? "active" : ""} onClick={() => setSection("audit")}>Nhật ký</button>}
        </nav>
      </aside>
      <section className="admin-content">
        <header><div><small>{user.email}</small><h1>{section === "posts" ? "Tin tức" : section === "services" ? "Dịch vụ" : section === "esg" ? "Chỉ số ESG" : section === "documents" ? "Tài liệu ESG" : section === "plots" ? "Phân khu" : section === "audit" ? "Nhật ký" : "Yêu cầu tư vấn"}</h1></div><button onClick={logout}>Đăng xuất</button></header>
        {error && <p role="alert" className="admin-error">{error}</p>}
        {section === "posts" && canEditPosts ? <PostManager /> : section === "services" && canEditPosts ? <ServiceManager /> : section === "esg" && canEditPosts ? <EsgMetricManager /> : section === "documents" && canEditPosts ? <EsgDocumentManager /> : section === "plots" && canEditPosts ? <LandPlotManager /> : section === "audit" && canViewAudit ? <AuditManager /> : canViewLeads ? <LeadManager /> : <p>Tài khoản này không có quyền xem yêu cầu tư vấn. Chọn một mục nội dung để tiếp tục.</p>}
      </section>
    </main>
  );
}
