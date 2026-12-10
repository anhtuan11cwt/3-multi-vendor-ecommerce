import { ArrowLeft, Inbox } from "lucide-react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import { getRoleLabel } from "@/lib/role-labels";
import TicketStatusBadge from "../ticket-status-badge";
import ReplyBox from "./reply-box";
import TicketActions from "./ticket-actions";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

function NotFoundState({ message }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-8 text-center max-[319px]:py-5 sm:px-4 sm:py-10 dark:border-slate-700 dark:bg-slate-800">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-700">
        <Inbox className="h-7 w-7" />
      </span>
      <p className="font-medium text-slate-700 text-sm dark:text-slate-300">
        {message}
      </p>
      <Link
        className="rounded-lg bg-lime-600 px-5 py-2.5 font-medium text-sm text-white transition-colors hover:bg-lime-700 max-[319px]:px-4"
        href="/dashboard/support"
      >
        Quay lại danh sách hỗ trợ
      </Link>
    </div>
  );
}

// Chi tiết yêu cầu hỗ trợ: toàn bộ hội thoại + ô trả lời + đóng/mở yêu cầu
export default async function TicketDetailPage({ params }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center max-[319px]:p-5 dark:border-slate-700 dark:bg-slate-800">
        <p className="text-slate-600 text-sm dark:text-slate-400">
          Vui lòng đăng nhập để xem yêu cầu hỗ trợ.
        </p>
      </div>
    );
  }

  if (!OBJECT_ID_REGEX.test(id)) {
    return <NotFoundState message="Không tìm thấy yêu cầu hỗ trợ" />;
  }

  const ticket = await db.supportTicket.findUnique({
    include: {
      messages: { orderBy: { createdAt: "asc" } },
      user: { select: { email: true, name: true } },
    },
    where: { id },
  });

  const isOwner = ticket?.userId === session.user.id;
  const isAdmin = session.user.role === "ADMIN";

  if (!ticket || (!isOwner && !isAdmin)) {
    return <NotFoundState message="Không tìm thấy yêu cầu hỗ trợ" />;
  }

  const isClosed = ticket.status === "CLOSED";

  return (
    <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
      {/* Tiêu đề */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <Link
            className="mb-2 inline-flex items-center gap-1 text-lime-600 text-sm hover:text-lime-700"
            href="/dashboard/support"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách
          </Link>
          <h1 className="min-w-0 break-words font-bold text-slate-800 text-xl max-[319px]:text-lg sm:text-2xl dark:text-slate-100">
            {ticket.subject}
          </h1>
          <p className="mt-1 break-words text-slate-500 text-sm dark:text-slate-400">
            {ticket.user?.name ?? "—"}
            {ticket.user?.email ? ` · ${ticket.user.email}` : ""} · Tạo lúc{" "}
            {new Date(ticket.createdAt).toLocaleString("vi-VN")}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 max-[319px]:gap-1.5">
          <TicketStatusBadge status={ticket.status} />
          <TicketActions status={ticket.status} ticketId={ticket.id} />
        </div>
      </div>

      {/* Hội thoại */}
      <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3 max-[319px]:p-2.5 sm:p-4 dark:border-slate-700 dark:bg-slate-900/50">
        {ticket.messages.length > 0 ? (
          ticket.messages.map((message) => {
            const isMine = message.senderId === session.user.id;
            return (
              <div
                className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                key={message.id}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 shadow-sm min-[400px]:max-w-[75%] ${
                    isMine
                      ? "bg-lime-100 text-slate-800 dark:bg-lime-900 dark:text-slate-100"
                      : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  <p className="mb-1 flex flex-wrap items-center gap-1.5 text-slate-500 text-xs dark:text-slate-400">
                    <span className="break-words font-medium">
                      {isMine ? "Bạn" : message.senderName}
                    </span>
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 dark:bg-slate-700">
                      {getRoleLabel(message.senderRole)}
                    </span>
                    <span>
                      {new Date(message.createdAt).toLocaleString("vi-VN")}
                    </span>
                  </p>
                  <p className="whitespace-pre-wrap break-words text-sm">
                    {message.content}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="py-4 text-center text-slate-500 text-sm dark:text-slate-400">
            Chưa có tin nhắn nào.
          </p>
        )}
      </div>

      {/* Trả lời / trạng thái đóng */}
      {isClosed ? (
        <div className="rounded-lg border border-slate-200 bg-white p-4 text-center text-slate-600 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
          Yêu cầu này đã đóng. Bấm <strong>Mở lại yêu cầu</strong> để tiếp tục
          trò chuyện.
        </div>
      ) : (
        <ReplyBox ticketId={ticket.id} />
      )}
    </div>
  );
}
