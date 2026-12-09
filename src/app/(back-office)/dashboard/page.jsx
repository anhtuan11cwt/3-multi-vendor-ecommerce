import { getServerSession } from "next-auth";
import DashboardCharts from "@/components/back-office/charts/dashboard-charts";
import CustomDataTable from "@/components/back-office/custom-data-table";
import FarmerDashboard from "@/components/back-office/farmer-dashboard";
import Heading from "@/components/back-office/heading";
import LargeCards from "@/components/back-office/large-cards";
import SmallCards from "@/components/back-office/small-cards";
import UserDashboard from "@/components/back-office/user-dashboard";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  const role = session?.user?.role?.toLowerCase();

  if (!session?.user?.id) {
    return (
      <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
        <Heading title="Tổng quan bảng điều khiển" />
        <p className="text-slate-600 text-sm dark:text-slate-400">
          Vui lòng đăng nhập để xem bảng điều khiển.
        </p>
      </div>
    );
  }

  if (role === "user") return <UserDashboard />;
  if (role === "farmer") return <FarmerDashboard />;

  // Admin: thống kê trên toàn hệ thống (không lọc theo người dùng)
  const [orders, sales] = await Promise.all([
    db.order.findMany({ orderBy: { createdAt: "desc" } }),
    db.sale.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
      <Heading title="Tổng quan bảng điều khiển" />
      <LargeCards sales={sales} />
      <SmallCards orders={orders} />
      <DashboardCharts orders={orders} sales={sales} />
      <CustomDataTable />
    </div>
  );
}
