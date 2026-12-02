import { getServerSession } from "next-auth";
import Heading from "@/components/back-office/heading";
import OverviewCards from "@/components/back-office/overview-cards";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";

export default async function FarmerDashboard() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <Heading title="Chào mừng nông dân đến với bảng điều khiển" />
        <p className="text-slate-600 text-sm dark:text-slate-400">
          Vui lòng đăng nhập để xem thống kê cửa hàng của bạn.
        </p>
      </div>
    );
  }

  // Doanh số của riêng nông dân đang đăng nhập (Sale.vendorId = User ID)
  const sales = await db.sale.findMany({ where: { vendorId: userId } });

  // Sản phẩm của riêng nông dân: khi tạo sản phẩm, farmerId được lưu vào
  // FarmerProfile.userId nên ta lọc qua quan hệ farmer.userId
  const products = await db.product.findMany({
    include: { farmer: { select: { userId: true } } },
    where: { farmer: { userId } },
  });

  const productsCount = products.length;
  const salesCount = sales.length;
  const totalRevenue = sales.reduce(
    (cumulative, item) => cumulative + item.total,
    0,
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      <Heading title="Chào mừng nông dân đến với bảng điều khiển" />

      <OverviewCards
        productsCount={productsCount}
        salesCount={salesCount}
        totalRevenue={totalRevenue}
      />

      <p className="text-slate-600 text-sm dark:text-slate-400">
        Bạn đang đăng nhập với vai trò nông dân. Từ đây bạn có thể quản lý sản
        phẩm, mã giảm giá, theo dõi doanh số và hoạt động cửa hàng của mình.
      </p>
    </div>
  );
}
