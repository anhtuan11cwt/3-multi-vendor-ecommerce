import Link from "next/link";
import DataTable from "@/components/data-table/data-table";
import { COMMISSION_RATE, computeFarmerWallet } from "@/lib/wallet";
import { historyColumns } from "./history-columns";
import WithdrawForm from "./withdraw-form";

function formatMoney(value) {
  return Number(value ?? 0).toLocaleString("vi-VN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
}

function StatCard({ accent, label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm max-[319px]:p-2.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
      <p className="text-slate-500 text-xs dark:text-slate-400">{label}</p>
      <p
        className={`mt-1 font-bold text-lg tabular-nums max-[319px]:text-base sm:text-xl ${accent}`}
      >
        {value}
      </p>
    </div>
  );
}

function WithdrawalStatusBadge({ status }) {
  const styles = {
    APPROVED:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    PENDING:
      "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
    REJECTED: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };
  const labels = {
    APPROVED: "Đã duyệt",
    PENDING: "Chờ duyệt",
    REJECTED: "Từ chối",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium text-xs ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

// Ví tiền của nông dân: số dư tính lại từ Sale − hoa hồng − tiền đã rút
export default async function FarmerWallet({ userId }) {
  const wallet = await computeFarmerWallet(userId);

  return (
    <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
      {/* 4 thẻ tổng hợp */}
      <div className="grid grid-cols-1 gap-3 max-[319px]:gap-2 min-[400px]:grid-cols-2 min-[768px]:grid-cols-4">
        <StatCard
          accent="text-lime-700 dark:text-lime-400"
          label="Số dư khả dụng"
          value={`${formatMoney(wallet.availableBalance)}đ`}
        />
        <StatCard
          accent="text-slate-800 dark:text-slate-100"
          label="Tổng doanh thu"
          value={`${formatMoney(wallet.grossSales)}đ`}
        />
        <StatCard
          accent="text-red-600 dark:text-red-400"
          label={`Hoa hồng (${COMMISSION_RATE * 100}%)`}
          value={`−${formatMoney(wallet.commission)}đ`}
        />
        <StatCard
          accent="text-amber-600 dark:text-amber-400"
          label="Đang chờ rút"
          value={`${formatMoney(wallet.pendingWithdrawals)}đ`}
        />
      </div>

      {/* Form rút tiền */}
      <section className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm max-[319px]:p-2.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-3 font-medium text-slate-800 text-sm dark:text-slate-100">
          Rút tiền
        </p>
        <WithdrawForm availableBalance={wallet.availableBalance} />
        <p className="mt-3 text-slate-500 text-xs dark:text-slate-400">
          Yêu cầu được quản trị viên duyệt thủ công. Sau khi duyệt, tiền sẽ được
          chuyển theo thông tin bạn ghi chú.
        </p>
      </section>

      {/* Yêu cầu rút tiền của tôi */}
      <section className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm max-[319px]:p-2.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-3 font-medium text-slate-800 text-sm dark:text-slate-100">
          Yêu cầu rút tiền của tôi
        </p>
        {wallet.withdrawals.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-slate-200 border-b text-slate-500 text-xs dark:border-slate-700 dark:text-slate-400">
                  <th className="py-2 pr-3 font-medium">Ngày gửi</th>
                  <th className="py-2 pr-3 font-medium">Số tiền</th>
                  <th className="py-2 pr-3 font-medium">Ghi chú</th>
                  <th className="py-2 font-medium">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {wallet.withdrawals.map((withdrawal) => (
                  <tr
                    className="border-slate-100 border-b last:border-b-0 dark:border-slate-700/60"
                    key={withdrawal.id}
                  >
                    <td className="py-2 pr-3 text-slate-600 text-xs sm:text-sm dark:text-slate-300">
                      {new Date(withdrawal.createdAt).toLocaleDateString(
                        "vi-VN",
                      )}
                    </td>
                    <td className="py-2 pr-3 font-medium tabular-nums">
                      {formatMoney(withdrawal.amount)}đ
                    </td>
                    <td className="py-2 pr-3 text-slate-600 text-xs sm:text-sm dark:text-slate-300">
                      {withdrawal.note || "—"}
                    </td>
                    <td className="py-2">
                      <WithdrawalStatusBadge status={withdrawal.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-slate-500 text-sm dark:text-slate-400">
            Bạn chưa gửi yêu cầu rút tiền nào.{" "}
            <Link
              className="text-lime-600 hover:underline"
              href="/dashboard/sales"
            >
              Xem doanh số
            </Link>{" "}
            để biết tiền về từ đâu.
          </p>
        )}
      </section>

      {/* Lịch sử giao dịch */}
      <section>
        <p className="mb-3 font-medium text-slate-800 text-sm dark:text-slate-100">
          Lịch sử giao dịch
        </p>
        <DataTable
          columnLabels={{
            amount: "Số tiền",
            date: "Ngày tạo",
            description: "Nội dung",
            status: "Trạng thái",
            type: "Loại giao dịch",
          }}
          columns={historyColumns}
          data={wallet.history}
          filterKeys={["description"]}
        />
      </section>
    </div>
  );
}
