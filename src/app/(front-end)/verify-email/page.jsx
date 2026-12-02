import { Info, MailCheck } from "lucide-react";
import db from "@/lib/db";

export const metadata = {
  description:
    "Xác thực địa chỉ email sau khi tạo tài khoản nông dân trên nền tảng.",
  title: "Xác thực email | LiLi",
};

const FALLBACK_MESSAGE = {
  description:
    "Cảm ơn bạn đã tạo tài khoản cùng chúng tôi. Chúng tôi đã gửi một email để xác thực tài khoản của bạn. Vui lòng kiểm tra hộp thư đến và bấm vào liên kết trong email để hoàn tất quá trình đăng ký.",
  title: "Đã gửi email — Xác thực tài khoản",
};

export default async function VerifyEmailPage({ searchParams }) {
  const { userId } = await searchParams;

  let user = null;
  if (userId) {
    try {
      user = await db.user.findUnique({ where: { id: userId } });
    } catch {
      user = null;
    }
  }

  return (
    <div className="mx-auto mt-4 max-w-3xl space-y-3 sm:mt-8 min-[400px]:space-y-4">
      <div
        className="flex gap-2 rounded-lg border border-green-300 bg-green-50 p-2.5 text-green-800 sm:p-4 min-[400px]:gap-3 min-[400px]:p-3 dark:border-green-800 dark:bg-green-950 dark:text-green-300"
        role="alert"
      >
        <div className="flex h-5 w-5 shrink-0 items-center justify-center">
          <Info className="h-5 w-5" />
        </div>
        <div className="min-w-0 break-words text-sm">
          <p className="font-semibold">{FALLBACK_MESSAGE.title}</p>
          <p className="mt-1">{FALLBACK_MESSAGE.description}</p>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 min-[400px]:p-4 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center gap-2">
          <MailCheck className="text-lime-600 dark:text-lime-400" size={20} />
          <h2 className="font-semibold text-slate-900 dark:text-slate-100">
            Email nhận thư xác thực
          </h2>
        </div>

        {user ? (
          <>
            <p className="mt-3 break-all font-medium text-slate-900 text-sm sm:text-base dark:text-slate-100">
              {user.email}
            </p>
            <p className="mt-1 text-slate-500 text-xs sm:text-sm dark:text-slate-400">
              Nếu bạn nhập nhầm địa chỉ email, hãy thay đổi trước khi gửi lại
              email xác thực.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                className="mx-4 rounded-md bg-lime-600 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-lime-700"
                type="button"
              >
                Thay đổi email
              </button>
              <span className="text-slate-400 text-xs dark:text-slate-500">
                Chức năng gửi lại email sẽ được bổ sung ở phiên bản kế tiếp.
              </span>
            </div>
          </>
        ) : (
          <p className="mt-3 text-slate-500 text-sm dark:text-slate-400">
            Không tìm thấy tài khoản tương ứng. Vui lòng đăng ký lại hoặc kiểm
            tra lại liên kết bạn đã truy cập.
          </p>
        )}
      </div>
    </div>
  );
}
