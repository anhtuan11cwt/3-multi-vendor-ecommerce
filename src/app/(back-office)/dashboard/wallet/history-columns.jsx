"use client";

import DateColumn from "@/components/data-table/data-table-columns/date-column";
import SortableColumn from "@/components/data-table/data-table-columns/sortable-column";
import { Checkbox } from "@/components/ui/checkbox";

function formatMoney(value) {
  return Number(value ?? 0).toLocaleString("vi-VN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
}

function WithdrawalStatusBadge({ status }) {
  if (!status) return <span className="text-slate-400">—</span>;

  const styles = {
    APPROVED:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    PENDING:
      "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
    REJECTED: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  };
  const labels = {
    APPROVED: "Đã duyệt",
    PENDING: "Chờ duyệt",
    REJECTED: "Từ chối",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium text-xs ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

// Lịch sử giao dịch của ví: Sale (+) và Rút tiền (−)
export const historyColumns = [
  {
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),
    enableHiding: false,
    enableSorting: false,
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
    id: "select",
  },
  {
    accessorKey: "type",
    cell: ({ row }) => (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium text-xs ${
          row.getValue("type") === "sale"
            ? "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-300"
            : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
        }`}
      >
        {row.getValue("type") === "sale" ? "Doanh số" : "Rút tiền"}
      </span>
    ),
    header: "Loại giao dịch",
  },
  {
    accessorKey: "description",
    header: ({ column }) => <SortableColumn column={column} title="Nội dung" />,
  },
  {
    accessorKey: "amount",
    cell: ({ row }) => {
      const amount = row.getValue("amount");
      return (
        <span
          className={`font-medium tabular-nums ${
            amount >= 0
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {amount >= 0 ? "+" : ""}
          {formatMoney(amount)}đ
        </span>
      );
    },
    header: ({ column }) => <SortableColumn column={column} title="Số tiền" />,
  },
  {
    accessorKey: "status",
    cell: ({ row }) => (
      <WithdrawalStatusBadge status={row.getValue("status")} />
    ),
    enableSorting: false,
    header: "Trạng thái",
  },
  {
    accessorKey: "date",
    cell: ({ row }) => <DateColumn accessorKey="date" row={row} />,
    header: "Ngày tạo",
  },
];
