"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { apiMutation } from "@/lib/api";

export default function LeadForm({ visit = false }: { visit?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submitLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitted(false);
    setError("");
    setSending(true);
    try {
      const message = String(data.get("message") || "");
      const response = await apiMutation("/api/v1/leads", "POST", {
        name: data.get("name"), company: data.get("company"), email: data.get("email"),
        phone: data.get("phone"), industry: data.get("industry"), area: data.get("area"),
        expectedTime: data.get("expectedTime"),
        message: visit ? `Đăng ký khảo sát thực địa.${message ? ` ${message}` : ""}` : message,
        consent: data.get("consent") === "on",
      });
      if (!response.ok) throw new Error(response.status === 429
        ? "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau."
        : "Không thể gửi yêu cầu. Vui lòng kiểm tra thông tin và thử lại.");
      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể gửi yêu cầu lúc này. Vui lòng thử lại.");
    } finally {
      setSending(false);
    }
  }

  return <form className="lead-form" onSubmit={submitLead}>
    <div className="form-row"><label>Họ và tên<input required maxLength={120} name="name" placeholder="Nhập họ tên" /></label><label>Công ty<input maxLength={200} name="company" placeholder="Tên công ty" /></label></div>
    <div className="form-row"><label>Email<input required maxLength={254} type="email" name="email" placeholder="email@company.com" /></label><label>Điện thoại<input required maxLength={40} type="tel" name="phone" placeholder="Số điện thoại" /></label></div>
    <div className="form-row"><label>Ngành nghề<input maxLength={200} name="industry" placeholder="Ngành dự kiến" /></label><label>Diện tích cần thuê<input maxLength={120} name="area" placeholder="m²" /></label></div>
    <label>Thời gian dự kiến<input maxLength={120} name="expectedTime" placeholder="Thời gian dự kiến" /></label>
    <label>Nội dung<textarea maxLength={visit ? 3973 : 4000} name="message" placeholder="Thông tin bạn muốn tư vấn" rows={3} /></label>
    <label className="consent"><input type="checkbox" name="consent" required /> Tôi đồng ý cho Shinec Gia Lai xử lý dữ liệu cá nhân.</label>
    {submitted && <p className="form-success" role="status">Yêu cầu đã được ghi nhận.</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="primary-btn" disabled={sending} type="submit">{sending ? "Đang gửi..." : visit ? "Gửi đăng ký khảo sát" : "Gửi yêu cầu tư vấn"} <ArrowRight size={17} /></button>
  </form>;
}
