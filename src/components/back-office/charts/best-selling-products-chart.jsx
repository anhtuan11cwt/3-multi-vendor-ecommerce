"use client";

import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { Pie } from "react-chartjs-2";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = [
  "rgba(54, 162, 235, 0.7)",
  "rgba(255, 99, 132, 0.7)",
  "rgba(75, 192, 192, 0.7)",
  "rgba(255, 159, 64, 0.7)",
  "rgba(153, 102, 255, 0.7)",
  "rgba(201, 203, 207, 0.7)",
];

const BORDER_COLORS = COLORS.map((color) => color.replace("0.7", "1"));

const options = {
  maintainAspectRatio: true,
  plugins: {
    tooltip: {
      callbacks: {
        label: (context) =>
          ` ${context.label}: ${context.parsed ?? 0} sản phẩm`,
      },
    },
  },
  responsive: true,
};

export default function BestSellingProductsChart({ labels = [], values = [] }) {
  const hasData = values.length > 0 && values.some((value) => value > 0);

  const data = {
    datasets: [
      {
        backgroundColor: COLORS.slice(0, values.length),
        borderColor: BORDER_COLORS.slice(0, values.length),
        borderWidth: 1,
        data: values,
      },
    ],
    labels,
  };

  return (
    <Card className="bg-white shadow-xl dark:bg-slate-800 max-[319px]:[--card-spacing:--spacing(3)]">
      <CardHeader>
        <CardTitle className="text-slate-800 dark:text-slate-50">
          Sản phẩm bán chạy
        </CardTitle>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <div className="relative mx-auto w-full max-w-[280px]">
            <Pie data={data} options={options} />
          </div>
        ) : (
          <div className="flex h-[250px] w-full items-center justify-center text-slate-500 text-sm max-[319px]:h-[200px] dark:text-slate-400">
            Chưa có dữ liệu bán hàng
          </div>
        )}
      </CardContent>
    </Card>
  );
}
