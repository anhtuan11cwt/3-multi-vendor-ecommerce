"use client";

import { useState } from "react";
import { toast } from "sonner";

// Nút Duyệt / Từ chối yêu cầu rút tiền — chỉ hiển thị khi còn PENDING
export default function WithdrawalActions({ row }) {
  const withdrawalId = row.original?.id;
  const [loading, setLoading] = useState(false);

  async function handleReview(status) {
    setLoading(true);
    try {
      const response = await fetch(`/api/wallet/withdrawals/${withdrawalId}`, {
        body: JSON.stringify({ status }),
        headers: { "Content-Type": "application/json" },
        method: "PATCH",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Không thể xử lý yêu cầu");
      }

      toast.success(data.message);
      // Tải lại trang để bảng + số dư cập nhật ngay
      window.location.reload();
    } catch (error) {
      toast.error(error.message || "Không thể xử lý yêu cầu");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        className="rounded-full border border-green-500 bg-green-100 px-2.5 py-1 font-medium text-green-800 text-xs transition-opacity hover:bg-green-200 disabled:opacity-60 dark:bg-green-900 dark:text-green-300 dark:hover:bg-green-800"
        disabled={loading}
        onClick={() => handleReview("APPROVED")}
        type="button"
      >
        Duyệt
      </button>
      <button
        className="rounded-full border border-red-500 bg-red-100 px-2.5 py-1 font-medium text-red-800 text-xs transition-opacity hover:bg-red-200 disabled:opacity-60 dark:bg-red-900 dark:text-red-300 dark:hover:bg-red-800"
        disabled={loading}
        onClick={() => handleReview("REJECTED")}
        type="button"
      >
        Từ chối
      </button>
    </div>
  );
}
