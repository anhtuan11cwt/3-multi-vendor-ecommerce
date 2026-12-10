"use client";

import { useState } from "react";
import { toast } from "sonner";

// Form gửi yêu cầu rút tiền — kiểm tra số khả dụng phía trình duyệt,
// máy chủ vẫn kiểm tra lại lần nữa trước khi ghi.
export default function WithdrawForm({ availableBalance }) {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const parsedAmount = Number.parseFloat(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error("Vui lòng nhập số tiền hợp lệ");
      return;
    }
    if (parsedAmount > availableBalance) {
      toast.error("Số tiền vượt quá số dư khả dụng");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/wallet/withdraw", {
        body: JSON.stringify({ amount: parsedAmount, note }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Không thể gửi yêu cầu rút tiền");
      }

      toast.success(data.message);
      setAmount("");
      setNote("");
      // Tải lại trang để số dư + danh sách cập nhật ngay
      window.location.reload();
    } catch (error) {
      toast.error(error.message || "Không thể gửi yêu cầu rút tiền");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
        <div className="space-y-1.5">
          <label
            className="font-medium text-slate-700 text-sm dark:text-slate-300"
            htmlFor="withdraw-amount"
          >
            Số tiền (VNĐ)
          </label>
          <input
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            id="withdraw-amount"
            min="1"
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Ví dụ: 500000"
            step="1000"
            type="number"
            value={amount}
          />
        </div>
        <div className="space-y-1.5">
          <label
            className="font-medium text-slate-700 text-sm dark:text-slate-300"
            htmlFor="withdraw-note"
          >
            Ghi chú (số tài khoản, ngân hàng…)
          </label>
          <input
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            id="withdraw-note"
            maxLength={500}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Ngân hàng, số tài khoản, chủ tài khoản"
            type="text"
            value={note}
          />
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-slate-500 text-sm dark:text-slate-400">
          Số dư khả dụng:{" "}
          <span className="font-medium text-slate-700 tabular-nums dark:text-slate-200">
            {availableBalance.toLocaleString("vi-VN")}đ
          </span>
        </p>
        <button
          className="rounded-lg bg-lime-600 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-lime-700 disabled:opacity-60 sm:px-5"
          disabled={loading}
          type="submit"
        >
          {loading ? "Đang gửi..." : "Gửi yêu cầu rút tiền"}
        </button>
      </div>
    </form>
  );
}
