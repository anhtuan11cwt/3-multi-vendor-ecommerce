import LargeCard from "./large-card";

// Định dạng số ngắn gọn: 150000 → "150K", 1200000 → "1.2M"
function formatCurrency(value) {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (value >= 1_000) {
    return `${Math.round(value / 1_000)}K`;
  }
  return String(Math.round(value));
}

function sumSales(sales) {
  return sales.reduce((cumulative, item) => cumulative + item.total, 0);
}

export default function LargeCards({ sales = [] }) {
  const now = new Date();

  // Đầu tuần (thứ Hai) của tuần hiện tại
  const dayOfWeek = now.getDay(); // 0 = Chủ Nhật, 1 = Thứ Hai ...
  const daysSinceMonday = (dayOfWeek + 6) % 7;
  const startOfWeek = new Date(now);
  startOfWeek.setHours(0, 0, 0, 0);
  startOfWeek.setDate(now.getDate() - daysSinceMonday);

  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const todaySales = sumSales(
    sales.filter((item) => {
      const created = new Date(item.createdAt);
      return created.toDateString() === now.toDateString();
    }),
  );

  const thisWeekSales = sumSales(
    sales.filter((item) => {
      const created = new Date(item.createdAt);
      return created >= startOfWeek && created < startOfToday;
    }),
  );

  const thisMonthSales = sumSales(
    sales.filter((item) => new Date(item.createdAt) >= startOfMonth),
  );

  const allTimeSales = sumSales(sales);

  const orderStats = [
    {
      color: "bg-green-600",
      period: "Doanh thu hôm nay",
      sales: formatCurrency(todaySales),
    },
    {
      color: "bg-blue-600",
      period: "Doanh thu tuần này",
      sales: formatCurrency(thisWeekSales),
    },
    {
      color: "bg-orange-600",
      period: "Tháng này",
      sales: formatCurrency(thisMonthSales),
    },
    {
      color: "bg-purple-600",
      period: "Doanh thu tổng cộng",
      sales: formatCurrency(allTimeSales),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-2 sm:gap-4 lg:grid-cols-4 min-[360px]:grid-cols-2">
      {orderStats.map((stat) => (
        <LargeCard data={stat} key={stat.period} />
      ))}
    </div>
  );
}
