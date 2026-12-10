import { MessageSquare } from "lucide-react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import Heading from "@/components/back-office/heading";
import PageHeader from "@/components/back-office/page-header";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import TicketStatusBadge from "./ticket-status-badge";

// Danh sách yêu cầu hỗ trợ: quản trị viên thấy toàn bộ, nông dân thấy của mình
export default async function SupportPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <Heading title="Hỗ trợ" />
        <div className="rounded-md border p-8 text-center text-muted-foreground max-[319px]:p-5">
          Vui lòng đăng nhập để xem yêu cầu hỗ trợ.
        </div>
      </div>
    );
  }

  const role = session.user.role;
  const isAdmin = role === "ADMIN";
  const isFarmer = role === "FARMER";

  const tickets = await db.supportTicket.findMany({
    include: {
      _count: { select: { messages: true } },
      user: { select: { email: true, name: true } },
    },
    orderBy: { updatedAt: "desc" },
    where: isAdmin ? {} : { userId: session.user.id },
  });

  return (
    <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
      {isFarmer ? (
        <PageHeader
          heading="Hỗ trợ"
          href="/dashboard/support/new"
          linkTitle="Tạo yêu cầu"
        />
      ) : (
        <Heading title="Hỗ trợ" />
      )}

      {tickets.length > 0 ? (
        <ul className="space-y-2">
          {tickets.map((ticket) => (
            <li key={ticket.id}>
              <Link
                className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition-colors hover:border-lime-300 hover:bg-lime-50/40 max-[319px]:p-2.5 sm:flex-row sm:items-center sm:justify-between sm:p-4 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-lime-700"
                href={`/dashboard/support/${ticket.id}`}
              >
                <div className="min-w-0">
                  <p className="break-words font-medium text-slate-800 text-sm sm:text-base dark:text-slate-100">
                    {ticket.subject}
                  </p>
                  <p className="mt-1 break-words text-slate-500 text-xs dark:text-slate-400">
                    {isAdmin
                      ? `${ticket.user?.name ?? "—"} · ${ticket.user?.email ?? "—"} · `
                      : ""}
                    {ticket._count.messages} tin nhắn · Cập nhật{" "}
                    {new Date(ticket.updatedAt).toLocaleString("vi-VN")}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2 max-[319px]:gap-1.5">
                  <span className="inline-flex items-center gap-1 text-slate-400 text-xs">
                    <MessageSquare className="h-3.5 w-3.5" />
                    {ticket._count.messages}
                  </span>
                  <TicketStatusBadge status={ticket.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-8 text-center sm:px-4 sm:py-10 dark:border-slate-700 dark:bg-slate-800">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-700">
            <MessageSquare className="h-7 w-7" />
          </span>
          <p className="font-medium text-slate-700 text-sm dark:text-slate-300">
            {isFarmer
              ? "Bạn chưa gửi yêu cầu hỗ trợ nào."
              : "Chưa có yêu cầu hỗ trợ nào."}
          </p>
          {isFarmer && (
            <Link
              className="rounded-lg bg-lime-600 px-5 py-2.5 font-medium text-sm text-white transition-colors hover:bg-lime-700 max-[319px]:px-4"
              href="/dashboard/support/new"
            >
              Tạo yêu cầu đầu tiên
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
