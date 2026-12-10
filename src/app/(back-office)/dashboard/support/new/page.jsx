import Link from "next/link";
import { getServerSession } from "next-auth";
import Heading from "@/components/back-office/heading";
import { authOptions } from "@/lib/authOptions";
import NewTicketForm from "./new-ticket-form";

// Chỉ nông dân được tạo yêu cầu hỗ trợ
export default async function NewTicketPage() {
  const session = await getServerSession(authOptions);

  if (session?.user?.role !== "FARMER") {
    return (
      <div className="space-y-4 sm:space-y-6">
        <Heading title="Tạo yêu cầu hỗ trợ" />
        <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-8 text-center max-[319px]:py-5 sm:px-4 sm:py-10 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-slate-600 text-sm dark:text-slate-400">
            Chức năng này chỉ dành cho tài khoản nông dân.
          </p>
          <Link
            className="rounded-lg bg-lime-600 px-5 py-2.5 font-medium text-sm text-white transition-colors hover:bg-lime-700 max-[319px]:px-4"
            href="/dashboard/support"
          >
            Quay lại danh sách hỗ trợ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
      <div className="min-w-0">
        <Link
          className="mb-2 inline-flex items-center gap-1 text-lime-600 text-sm hover:text-lime-700"
          href="/dashboard/support"
        >
          ← Quay lại danh sách
        </Link>
        <h1 className="break-words font-bold text-slate-800 text-xl max-[319px]:text-lg sm:text-2xl dark:text-slate-100">
          Tạo yêu cầu hỗ trợ
        </h1>
        <p className="mt-1 text-slate-500 text-sm dark:text-slate-400">
          Mô tả vấn đề bạn cần hỗ trợ — quản trị viên sẽ trả lời trong yêu cầu
          hỗ trợ.
        </p>
      </div>
      <NewTicketForm />
    </div>
  );
}
