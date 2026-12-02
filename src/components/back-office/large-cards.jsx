import LargeCard from "./large-card";

export default function LargeCards({ sales = [] }) {
  // Tổng doanh thu toàn thời gian = tổng trường `total` của mọi bản ghi Sale
  const allTimeSales = sales
    .reduce((cumulative, item) => cumulative + item.total, 0)
    .toFixed(2);

  const orderStats = [
    {
      color: "bg-green-600",
      period: "Doanh thu hôm nay",
      sales: "110K",
    },
    {
      color: "bg-blue-600",
      period: "Doanh thu hôm qua",
      sales: "130K",
    },
    {
      color: "bg-orange-600",
      period: "Tháng này",
      sales: "300K",
    },
    {
      color: "bg-purple-600",
      period: "Doanh thu tổng cộng",
      sales: allTimeSales,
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
