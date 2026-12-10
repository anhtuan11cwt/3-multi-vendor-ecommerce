"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

// Form tạo yêu cầu hỗ trợ mới: tiêu đề + tin nhắn đầu tiên
export default function NewTicketForm() {
  const router = useRouter();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (subject.trim().length < 5) {
      toast.error("Tiêu đề tối thiểu 5 ký tự");
      return;
    }
    if (!message.trim()) {
      toast.error("Vui lòng nhập nội dung yêu cầu");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/support", {
        body: JSON.stringify({ message, subject }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Không thể gửi yêu cầu");
      }

      toast.success(data.message);
      router.push("/dashboard/support");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Không thể gửi yêu cầu");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="space-y-4 rounded-lg border border-slate-200 bg-white p-3 shadow-sm max-[319px]:space-y-3 max-[319px]:p-2.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800"
      onSubmit={handleSubmit}
    >
      <div className="space-y-1.5">
        <label
          className="font-medium text-slate-700 text-sm dark:text-slate-300"
          htmlFor="ticket-subject"
        >
          Tiêu đề
        </label>
        <input
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          id="ticket-subject"
          maxLength={200}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="Ví dụ: Không nhận được email xác thực"
          type="text"
          value={subject}
        />
      </div>

      <div className="space-y-1.5">
        <label
          className="font-medium text-slate-700 text-sm dark:text-slate-300"
          htmlFor="ticket-message"
        >
          Nội dung
        </label>
        <textarea
          className="min-h-32 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          id="ticket-message"
          maxLength={5000}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Mô tả vấn đề bạn cần hỗ trợ..."
          rows={6}
          value={message}
        />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-600 text-sm transition-colors hover:border-slate-400 hover:text-slate-800 sm:px-5 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-slate-100"
          onClick={() => router.back()}
          type="button"
        >
          Quay lại
        </button>
        <button
          className="rounded-lg bg-lime-600 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-lime-700 disabled:opacity-60 sm:px-5"
          disabled={loading}
          type="submit"
        >
          {loading ? "Đang gửi..." : "Gửi yêu cầu"}
        </button>
      </div>
    </form>
  );
}
