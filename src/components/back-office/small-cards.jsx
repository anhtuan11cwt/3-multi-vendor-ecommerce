import { CheckCheck, Loader2, RefreshCcw, ShoppingCart } from "lucide-react";
import SmallCard from "./small-card";

// Các trạng thái đơn hàng — khớp enum OrderStatus trong prisma/schema.prisma
const orderStatus = {
  canceled: "CANCELLED",
  delivering: "DELIVERED",
  pending: "PENDING",
  processing: "PROCESSING",
  shipping: "SHIPPED",
};

// Đếm số đơn hàng theo một trạng thái nhất định
function getOrdersCountByStatus(orders, status) {
  return orders.filter((order) => order.status === status).length;
}

export default function SmallCards({ orders = [] }) {
  const cards = [
    {
      icon: ShoppingCart,
      iconBg: "bg-orange-500",
      number: orders.length,
      title: "Tổng đơn hàng",
    },
    {
      icon: Loader2,
      iconBg: "bg-yellow-500",
      number: getOrdersCountByStatus(orders, orderStatus.pending),
      title: "Đơn chờ xử lý",
    },
    {
      icon: RefreshCcw,
      iconBg: "bg-blue-500",
      number: getOrdersCountByStatus(orders, orderStatus.processing),
      title: "Đơn đang xử lý",
    },
    {
      icon: CheckCheck,
      iconBg: "bg-green-500",
      number: getOrdersCountByStatus(orders, orderStatus.delivering),
      title: "Đơn đã giao",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-2 sm:gap-4 lg:grid-cols-4 min-[360px]:grid-cols-2">
      {cards.map((card) => (
        <SmallCard data={card} key={card.title} />
      ))}
    </div>
  );
}
