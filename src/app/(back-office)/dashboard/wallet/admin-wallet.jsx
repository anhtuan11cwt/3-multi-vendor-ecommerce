import DataTable from "@/components/data-table/data-table";
import db from "@/lib/db";
import { computeAllFarmerBalances } from "@/lib/wallet";
import { balanceColumns } from "./balance-columns";
import { withdrawalColumns } from "./withdrawal-columns";

// Ví tiền của quản trị viên: duyệt yêu cầu rút tiền + đối chiếu số dư nông dân
export default async function AdminWallet() {
  const [withdrawals, balances] = await Promise.all([
    db.withdrawalRequest.findMany({
      include: {
        user: { select: { email: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    computeAllFarmerBalances(),
  ]);

  const withdrawalRows = withdrawals.map((withdrawal) => ({
    ...withdrawal,
    farmerEmail: withdrawal.user?.email ?? "—",
    farmerName: withdrawal.user?.name ?? "—",
  }));

  return (
    <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
      {/* Yêu cầu rút tiền chờ xử lý */}
      <section>
        <p className="mb-3 font-medium text-slate-800 text-sm dark:text-slate-100">
          Yêu cầu rút tiền
        </p>
        <DataTable
          columnLabels={{
            amount: "Số tiền",
            createdAt: "Ngày gửi",
            farmerEmail: "Email",
            farmerName: "Nông dân",
            note: "Ghi chú",
            status: "Trạng thái",
          }}
          columns={withdrawalColumns}
          data={withdrawalRows}
          filterKeys={["farmerName"]}
          searchPlaceholder="Tìm theo tên nông dân..."
        />
      </section>

      {/* Số dư từng nông dân */}
      <section>
        <p className="mb-3 font-medium text-slate-800 text-sm dark:text-slate-100">
          Số dư theo nông dân
        </p>
        <DataTable
          columnLabels={{
            availableBalance: "Số dư khả dụng",
            commission: "Hoa hồng (10%)",
            email: "Email",
            grossSales: "Tổng doanh thu",
            name: "Nông dân",
            netEarnings: "Thực nhận",
            pendingWithdrawals: "Đã yêu cầu rút",
          }}
          columns={balanceColumns}
          data={balances}
          filterKeys={["name"]}
          searchPlaceholder="Tìm theo tên nông dân..."
        />
      </section>
    </div>
  );
}
