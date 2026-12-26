"use client";

import { useEffect, useState } from "react";
import { apiMutation } from "@/lib/api";

type Page<T> = { items: T[]; total: number; pageSize: number };

export function useAdminCollection<T>(path: string, label: string) {
  const [data, setData] = useState<Page<T> | null>(null);
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${path}/manage/all?page=${page}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        setData(await response.json() as Page<T>);
        setError("");
      })
      .catch(() => { if (!controller.signal.aborted) setError(`Không thể tải ${label}.`); });
    return () => controller.abort();
  }, [path, label, page, version]);

  async function save(id: number | undefined, values: unknown): Promise<boolean> {
    setError("");
    setBusy(true);
    try {
      const response = await apiMutation(id === undefined ? path : `${path}/${id}`, id === undefined ? "POST" : "PUT", values);
      if (!response.ok) throw new Error(response.status === 409
        ? "Slug đã tồn tại, kể cả trong dữ liệu đã xóa."
        : `Không thể lưu ${label}. Vui lòng kiểm tra thông tin.`);
      setPage(1);
      setVersion((previous) => previous + 1);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: number): Promise<boolean> {
    setError("");
    setBusy(true);
    try {
      const response = await apiMutation(`${path}/${id}`, "DELETE");
      if (!response.ok) throw new Error(`Không thể xóa ${label}.`);
      if (page > 1 && data?.items.length === 1) setPage(page - 1);
      else setVersion((previous) => previous + 1);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể kết nối máy chủ.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  return { data, page, setPage, error, busy, save, remove };
}
