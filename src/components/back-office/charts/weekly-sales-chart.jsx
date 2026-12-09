"use client";

import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import { useState } from "react";
import { Line } from "react-chartjs-2";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

// Định dạng số ngắn gọn: 150000 → "150K", 1200000 → "1.2M"
function formatCompact(value) {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (value >= 1_000) {
    return `${Math.round(value / 1_000)}K`;
  }
  return String(Math.round(value));
}

const options = (isSales) => ({
  maintainAspectRatio: false,
  plugins: {
    legend: { position: "top" },
    title: { display: false },
    tooltip: {
      callbacks: {
        label: (context) => {
          const value = context.parsed.y ?? 0;
          return isSales
            ? ` Doanh thu: ${formatCompact(value)}đ`
            : ` Đơn hàng: ${value}`;
        },
      },
    },
  },
  responsive: true,
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (value) => (isSales ? formatCompact(value) : value),
      },
    },
  },
});

export default function WeeklySalesChart({
  labels = [],
  ordersData = [],
  salesData = [],
}) {
  const [chartToDisplay, setChartToDisplay] = useState("sales");
  const isSales = chartToDisplay === "sales";

  const hasData =
    salesData.some((value) => value > 0) ||
    ordersData.some((value) => value > 0);

  const tabs = [
    {
      data: {
        datasets: [
          {
            backgroundColor: "rgba(75, 192, 192, 0.5)",
            borderColor: "rgb(75, 192, 192)",
            data: salesData,
            fill: true,
            label: "Doanh thu",
            tension: 0.5,
          },
        ],
        labels,
      },
      title: "Doanh thu",
      type: "sales",
    },
    {
      data: {
        datasets: [
          {
            backgroundColor: "rgba(255, 159, 64, 0.5)",
            borderColor: "rgb(255, 159, 64)",
            data: ordersData,
            fill: true,
            label: "Đơn hàng",
            tension: 0.5,
          },
        ],
        labels,
      },
      title: "Đơn hàng",
      type: "orders",
    },
  ];

  const activeTab = tabs.find((tab) => tab.type === chartToDisplay);

  return (
    <Card className="bg-white shadow-xl dark:bg-slate-800 max-[319px]:[--card-spacing:--spacing(3)]">
      <CardHeader>
        <div className="flex flex-col gap-3 max-[319px]:gap-2 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-slate-800 dark:text-slate-50">
            Doanh thu 7 ngày gần nhất
          </CardTitle>
          <div className="flex gap-2 max-[319px]:gap-1.5">
            {tabs.map((tab) => (
              <Button
                key={tab.type}
                onClick={() => setChartToDisplay(tab.type)}
                size="sm"
                variant={chartToDisplay === tab.type ? "default" : "ghost"}
              >
                {tab.title}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <div className="relative h-[250px] w-full max-[319px]:h-[200px] sm:h-[300px]">
            <Line data={activeTab.data} options={options(isSales)} />
          </div>
        ) : (
          <div className="flex h-[250px] w-full items-center justify-center text-slate-500 text-sm max-[319px]:h-[200px] sm:h-[300px] dark:text-slate-400">
            Chưa có dữ liệu trong 7 ngày gần nhất
          </div>
        )}
      </CardContent>
    </Card>
  );
}
