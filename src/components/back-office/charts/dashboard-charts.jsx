import BestSellingProductsChart from "./best-selling-products-chart";
import WeeklySalesChart from "./weekly-sales-chart";

// Ngày trong tuần ngắn gọn theo locale Việt Nam
const DAY_LABELS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

// Trả về mảng 7 ngày gần nhất (tính cả hôm nay), mới → cũ
function last7Days() {
  const days = [];
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date(now);
    date.setDate(now.getDate() - offset);
    days.push(date);
  }
  return days;
}

function dayKey(date) {
  return date.toDateString();
}

// Tổng hợp doanh thu (Sale.total) và số đơn theo từng ngày trong 7 ngày qua
function buildWeeklyData(sales = [], orders = []) {
  const days = last7Days();

  const labels = days.map((day) => DAY_LABELS[day.getDay()]);

  const revenueByDay = days.map(() => 0);
  for (const sale of sales) {
    const index = days.findIndex(
      (day) => dayKey(day) === dayKey(new Date(sale.createdAt)),
    );
    if (index !== -1) revenueByDay[index] += Number(sale.total) || 0;
  }

  const ordersByDay = days.map(() => 0);
  for (const order of orders) {
    const index = days.findIndex(
      (day) => dayKey(day) === dayKey(new Date(order.createdAt)),
    );
    if (index !== -1) ordersByDay[index] += 1;
  }

  return { labels, ordersByDay, revenueByDay };
}

// Top 5 sản phẩm bán chạy theo tổng số lượng bán (từ Sale), gộp phần còn lại
function buildBestSellingData(sales = []) {
  const byProduct = new Map();

  for (const sale of sales) {
    const key = sale.productId ?? sale.productTitle ?? "khac";
    const current = byProduct.get(key) ?? {
      quantity: 0,
      title: sale.productTitle ?? "Sản phẩm",
    };
    current.quantity += Number(sale.productQuantity) || 0;
    byProduct.set(key, current);
  }

  const sorted = [...byProduct.values()].sort(
    (a, b) => b.quantity - a.quantity,
  );

  if (sorted.length === 0) return { labels: [], values: [] };

  const top = sorted.slice(0, 5);
  const rest = sorted.slice(5);
  const labels = top.map((item) => item.title);
  const values = top.map((item) => item.quantity);

  if (rest.length > 0) {
    labels.push("Khác");
    values.push(
      rest.reduce((cumulative, item) => cumulative + item.quantity, 0),
    );
  }

  return { labels, values };
}

export default function DashboardCharts({ orders = [], sales = [] }) {
  const weekly = buildWeeklyData(sales, orders);
  const bestSelling = buildBestSellingData(sales);

  return (
    <div className="grid grid-cols-1 gap-4 max-[319px]:gap-3 lg:grid-cols-2">
      <WeeklySalesChart
        labels={weekly.labels}
        ordersData={weekly.ordersByDay}
        salesData={weekly.revenueByDay}
      />
      <BestSellingProductsChart
        labels={bestSelling.labels}
        values={bestSelling.values}
      />
    </div>
  );
}
