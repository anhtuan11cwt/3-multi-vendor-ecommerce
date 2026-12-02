import { BadgeDollarSign, Package, ReceiptText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * Thẻ tổng quan của nông dân: số sản phẩm, số đơn bán và tổng doanh thu.
 * Số lượng luôn hiển thị ít nhất 2 chữ số (vd: 05, 12).
 */
export default function OverviewCards({
  productsCount = 0,
  salesCount = 0,
  totalRevenue = 0,
}) {
  const stats = [
    {
      icon: Package,
      iconBg: "bg-blue-500",
      title: "Sản phẩm",
      value: String(productsCount).padStart(2, "0"),
    },
    {
      icon: ReceiptText,
      iconBg: "bg-orange-500",
      title: "Đơn bán",
      value: String(salesCount).padStart(2, "0"),
    },
    {
      icon: BadgeDollarSign,
      iconBg: "bg-green-500",
      title: "Tổng doanh thu",
      value: totalRevenue.toFixed(2),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-2 min-[520px]:grid-cols-3 min-[520px]:gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card
            className="bg-slate-50 p-2 sm:p-4 dark:bg-slate-700"
            key={stat.title}
          >
            <div className="flex items-center gap-2 sm:gap-4">
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white sm:h-12 sm:w-12",
                  stat.iconBg,
                )}
              >
                <Icon size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block truncate text-slate-800 text-xs dark:text-slate-50">
                  {stat.title}
                </span>
                <p className="truncate font-bold text-lg text-slate-900 tabular-nums sm:text-2xl dark:text-slate-50">
                  {stat.value}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
