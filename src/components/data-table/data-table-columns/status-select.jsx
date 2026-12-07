"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function StatusSelect({ row }) {
  const currentStatus = row.getValue("status");
  const userId = row.original?.id;

  const [status, setStatus] = useState(currentStatus === true);
  const [loading, setLoading] = useState(false);

  async function handleChange(event) {
    const newStatus = event.target.value === "true";

    setStatus(newStatus);
    setLoading(true);

    try {
      const response = await fetch(`/api/farmers/${userId}`, {
        body: JSON.stringify({ emailVerified: newStatus, status: newStatus }),
        headers: { "Content-Type": "application/json" },
        method: "PUT",
      });

      if (!response.ok) {
        throw new Error("Cập nhật thất bại");
      }

      toast.success(
        newStatus
          ? "Đã phê duyệt tài khoản nông dân"
          : "Đã chuyển về trạng thái chờ duyệt",
      );
    } catch (error) {
      setStatus(!newStatus);
      toast.error(error.message || "Không thể cập nhật trạng thái");
    } finally {
      setLoading(false);
    }
  }

  return (
    <select
      className={`w-full cursor-pointer appearance-none rounded-full border px-3 py-1.5 font-medium text-xs outline-none transition-all ${
        status
          ? "border-green-500 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
          : "border-amber-500 bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300"
      } ${loading ? "opacity-60" : ""}`}
      disabled={loading}
      onChange={handleChange}
      value={String(status)}
    >
      <option value="false">Chờ duyệt</option>
      <option value="true">Đã phê duyệt</option>
    </select>
  );
}
