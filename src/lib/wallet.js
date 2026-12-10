import db from "@/lib/db";

// Hoa hồng nền tảng thu trên mỗi đơn của nông dân (10%)
export const COMMISSION_RATE = 0.1;

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Tính lại ví của nông dân mỗi lần đọc từ dữ liệu hiện có:
 * - grossSales: tổng Sale.total của nông dân
 * - commission: 10% grossSales
 * - netEarnings: 90% grossSales (phần nông dân thực nhận)
 * - availableBalance = netEarnings − yêu cầu rút PENDING/APPROVED
 *   (trừ cả PENDING để nông dân không rút trùng số tiền đang chờ duyệt)
 *
 * Không có bảng sổ cái: sửa/xóa Sale trong quá khứ sẽ làm số dư đổi theo.
 */
export async function computeFarmerWallet(userId) {
  const [sales, withdrawals] = await Promise.all([
    db.sale.findMany({
      orderBy: { createdAt: "desc" },
      where: { vendorId: userId },
    }),
    db.withdrawalRequest.findMany({
      orderBy: { createdAt: "desc" },
      where: { userId },
    }),
  ]);

  const grossSales = roundMoney(
    sales.reduce((sum, sale) => sum + sale.total, 0),
  );
  const commission = roundMoney(grossSales * COMMISSION_RATE);
  const netEarnings = roundMoney(grossSales - commission);

  const sumByStatus = (statuses) =>
    roundMoney(
      withdrawals
        .filter((withdrawal) => statuses.includes(withdrawal.status))
        .reduce((sum, withdrawal) => sum + withdrawal.amount, 0),
    );

  const pendingWithdrawals = sumByStatus(["PENDING"]);
  const approvedWithdrawals = sumByStatus(["APPROVED"]);
  const availableBalance = roundMoney(
    netEarnings - pendingWithdrawals - approvedWithdrawals,
  );

  // Lịch sử gộp: Sale → có (+phần thực nhận), Rút tiền → trừ (−số tiền).
  // Yêu cầu bị từ chối có số tiền = 0 (không ảnh hưởng số dư).
  const history = [
    ...sales.map((sale) => ({
      amount: roundMoney(sale.total * (1 - COMMISSION_RATE)),
      date: sale.createdAt,
      description: sale.productTitle || "Doanh số bán hàng",
      id: sale.id,
      status: null,
      type: "sale",
    })),
    ...withdrawals.map((withdrawal) => ({
      amount:
        withdrawal.status === "REJECTED" ? 0 : -roundMoney(withdrawal.amount),
      date: withdrawal.createdAt,
      description: "Rút tiền",
      id: withdrawal.id,
      status: withdrawal.status,
      type: "withdrawal",
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  return {
    approvedWithdrawals,
    availableBalance,
    commission,
    grossSales,
    history,
    netEarnings,
    pendingWithdrawals,
    withdrawals,
  };
}

/**
 * Số dư toàn bộ nông dân cho quản trị viên đối chiếu trước khi duyệt rút tiền.
 * Trả về mảng { userId, name, email, grossSales, commission, netEarnings,
 * pendingWithdrawals, availableBalance } sắp xếp theo số dư giảm dần.
 */
export async function computeAllFarmerBalances() {
  const [farmers, salesByVendor, withdrawalsByUser] = await Promise.all([
    db.user.findMany({
      orderBy: { createdAt: "desc" },
      select: { email: true, id: true, name: true },
      where: { role: "FARMER" },
    }),
    db.sale.groupBy({
      _sum: { total: true },
      by: ["vendorId"],
    }),
    db.withdrawalRequest.groupBy({
      _sum: { amount: true },
      by: ["userId"],
      where: { status: { in: ["PENDING", "APPROVED"] } },
    }),
  ]);

  const grossByVendor = new Map(
    salesByVendor.map((row) => [row.vendorId, row._sum.total ?? 0]),
  );
  const withdrawnByUser = new Map(
    withdrawalsByUser.map((row) => [row.userId, row._sum.amount ?? 0]),
  );

  return farmers
    .map((farmer) => {
      const grossSales = roundMoney(grossByVendor.get(farmer.id) ?? 0);
      const commission = roundMoney(grossSales * COMMISSION_RATE);
      const netEarnings = roundMoney(grossSales - commission);
      const pendingWithdrawals = roundMoney(
        withdrawnByUser.get(farmer.id) ?? 0,
      );

      return {
        availableBalance: roundMoney(netEarnings - pendingWithdrawals),
        commission,
        email: farmer.email,
        grossSales,
        name: farmer.name,
        netEarnings,
        pendingWithdrawals,
        userId: farmer.id,
      };
    })
    .sort((a, b) => b.availableBalance - a.availableBalance);
}
