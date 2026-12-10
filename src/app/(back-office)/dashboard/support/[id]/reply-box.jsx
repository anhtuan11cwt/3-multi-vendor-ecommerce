"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

// Ô trả lời tin nhắn trong yêu cầu hỗ trợ (nông dân và quản trị viên đều dùng)
export default function ReplyBox({ ticketId }) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!content.trim()) {
      toast.error("Vui lòng nhập nội dung tin nhắn");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/support/${ticketId}/messages`, {
        body: JSON.stringify({ content }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Không thể gửi tin nhắn");
      }

      toast.success(data.message);
      setContent("");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Không thể gửi tin nhắn");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="space-y-2 rounded-lg border border-slate-200 bg-white p-3 shadow-sm max-[319px]:p-2.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800"
      onSubmit={handleSubmit}
    >
      <label
        className="font-medium text-slate-700 text-sm dark:text-slate-300"
        htmlFor="ticket-reply"
      >
        Trả lời
      </label>
      <textarea
        className="min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        id="ticket-reply"
        maxLength={5000}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Nhập nội dung trả lời..."
        rows={4}
        value={content}
      />
      <div className="flex justify-end">
        <button
          className="rounded-lg bg-lime-600 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-lime-700 disabled:opacity-60 max-[319px]:px-3 sm:px-5"
          disabled={loading}
          type="submit"
        >
          {loading ? "Đang gửi..." : "Gửi tin nhắn"}
        </button>
      </div>
    </form>
  );
}
