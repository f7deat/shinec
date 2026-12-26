"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { apiMutation } from "@/lib/api";

export default function LeadForm({
  visit = false,
  defaultSubject = "",
  onSuccess,
}: {
  visit?: boolean;
  defaultSubject?: string;
  onSuccess?: () => void;
}) {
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
      const rawMessage = String(data.get("message") || "").trim();
      const prefixParts: string[] = [];
      if (visit) prefixParts.push("Đăng ký tư vấn / khảo sát thực địa.");
      if (defaultSubject) prefixParts.push(`Quan tâm: ${defaultSubject}.`);
      const fullMessage = [...prefixParts, rawMessage].filter(Boolean).join(" ");

      const response = await apiMutation("/api/v1/leads", "POST", {
        name: data.get("name"),
        company: data.get("company"),
        email: data.get("email"),
        phone: data.get("phone"),
        industry: data.get("industry"),
        area: data.get("area"),
        expectedTime: data.get("expectedTime"),
        message: fullMessage.slice(0, 4000),
        consent: data.get("consent") === "on",
      });
      if (!response.ok) {
        throw new Error(
          response.status === 429
            ? "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau."
            : "Không thể gửi yêu cầu. Vui lòng kiểm tra thông tin và thử lại."
        );
      }
      setSubmitted(true);
      form.reset();
      onSuccess?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể gửi yêu cầu lúc này. Vui lòng thử lại."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="lead-form" onSubmit={submitLead}>
      {defaultSubject && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-900">
          Chủ đề tư vấn: <strong className="font-semibold">{defaultSubject}</strong>
        </div>
      )}
      <div className="form-row">
        <label>
          Họ và tên *
          <input required maxLength={120} name="name" placeholder="Nhập họ tên" />
        </label>
        <label>
          Doanh nghiệp / Công ty
          <input maxLength={200} name="company" placeholder="Tên công ty" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Email *
          <input
            required
            maxLength={254}
            type="email"
            name="email"
            placeholder="email@company.com"
          />
        </label>
        <label>
          Số điện thoại *
          <input required maxLength={40} type="tel" name="phone" placeholder="09xx xxx xxx" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Ngành nghề sản xuất
          <input maxLength={200} name="industry" placeholder="VD: Nông – lâm sản, cơ khí..." />
        </label>
        <label>
          Diện tích cần thuê
          <input maxLength={120} name="area" placeholder="VD: 5.000 m² hoặc 1 ha" />
        </label>
      </div>
      <label>
        Thời gian dự kiến triển khai
        <input maxLength={120} name="expectedTime" placeholder="VD: Quý 2/2027" />
      </label>
      <label>
        Nội dung cần tư vấn
        <textarea
          maxLength={3500}
          name="message"
          placeholder="Chia sẻ thêm về nhu cầu quỹ đất, nhà xưởng, hạ tầng điện/nước..."
          rows={3}
        />
      </label>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          Tôi đồng ý cho Công ty Cổ phần Shinec Gia Lai xử lý thông tin liên hệ để tư vấn dự án.
        </span>
      </label>
      {submitted && (
        <p className="form-success flex items-center gap-2" role="status">
          <CheckCircle2 size={17} />
          Yêu cầu đã được ghi nhận. Đội ngũ Shinec Gia Lai sẽ liên hệ sớm nhất!
        </p>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="primary-btn" disabled={sending} type="submit">
        {sending
          ? "Đang gửi..."
          : visit
            ? "Gửi đăng ký & Nhận báo giá"
            : "Gửi yêu cầu tư vấn"}
        <ArrowRight size={17} />
      </button>
    </form>
  );
}
