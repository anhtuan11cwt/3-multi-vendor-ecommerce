"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

// Nút đóng / mở lại yêu cầu hỗ trợ (chủ yêu cầu hoặc quản trị viên)
export default function TicketActions({ status, ticketId }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const isClosed = status === "CLOSED";

  async function handleToggle() {
    setLoading(true);
    try {
      const response = await fetch(`/api/support/${ticketId}`, {
        body: JSON.stringify({ status: isClosed ? "OPEN" : "CLOSED" }),
        headers: { "Content-Type": "application/json" },
        method: "PATCH",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Không thể cập nhật yêu cầu hỗ trợ");
      }

      toast.success(data.message);
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Không thể cập nhật yêu cầu hỗ trợ");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      className={`rounded-lg border px-4 py-2 font-medium text-sm transition-colors disabled:opacity-60 max-[319px]:px-3 ${
        isClosed
          ? "border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-slate-100"
          : "border-red-300 bg-white text-red-600 hover:border-red-400 hover:text-red-700 dark:border-red-800 dark:bg-slate-800 dark:text-red-400 dark:hover:text-red-300"
      }`}
      disabled={loading}
      onClick={handleToggle}
      type="button"
    >
      {loading ? "Đang xử lý..." : isClosed ? "Mở lại yêu cầu" : "Đóng yêu cầu"}
    </button>
  );
}
