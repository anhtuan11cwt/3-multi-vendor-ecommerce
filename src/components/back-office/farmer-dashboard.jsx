import { ShieldCheck } from "lucide-react";
import { getServerSession } from "next-auth";
import Heading from "@/components/back-office/heading";
import LogoutButton from "@/components/back-office/LogoutButton";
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

  const isApproved = session?.user?.status === true;

  if (!isApproved) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <Heading title="Tài khoản đang chờ duyệt" />
        <div className="mx-auto max-w-xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-center shadow-lg min-[400px]:p-6 dark:border-amber-700 dark:bg-amber-950">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 min-[400px]:h-14 min-[400px]:w-14 dark:bg-amber-900">
            <ShieldCheck className="h-6 w-6 text-amber-600 min-[400px]:h-7 min-[400px]:w-7 dark:text-amber-400" />
          </div>
          <h2 className="mb-2 font-bold text-amber-800 text-lg min-[400px]:text-xl dark:text-amber-300">
            Tài khoản của bạn đang được xem xét
          </h2>
          <p className="mb-2 text-amber-700 text-sm dark:text-amber-400">
            Thông tin tài khoản và hồ sơ nông dân của bạn đang được quản trị
            viên kiểm tra.
          </p>
          <p className="mb-6 text-amber-700 text-sm dark:text-amber-400">
            Thời gian phê duyệt dự kiến từ 24 đến 48 giờ. Bạn sẽ nhận được thông
            báo ngay khi tài khoản được duyệt.
          </p>
          <div className="mx-auto max-w-xs">
            <LogoutButton />
          </div>
        </div>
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
