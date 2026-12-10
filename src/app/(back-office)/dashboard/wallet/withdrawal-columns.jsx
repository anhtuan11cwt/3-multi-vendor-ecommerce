"use client";

import DateColumn from "@/components/data-table/data-table-columns/date-column";
import SortableColumn from "@/components/data-table/data-table-columns/sortable-column";
import { Checkbox } from "@/components/ui/checkbox";
import WithdrawalActions from "./withdrawal-actions";

function formatMoney(value) {
  return Number(value ?? 0).toLocaleString("vi-VN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
}

function StatusBadge({ status }) {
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

// Quản trị viên: danh sách yêu cầu rút tiền của toàn bộ nông dân
export const withdrawalColumns = [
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
    accessorKey: "farmerName",
    header: ({ column }) => <SortableColumn column={column} title="Nông dân" />,
  },
  {
    accessorKey: "farmerEmail",
    header: "Email",
  },
  {
    accessorKey: "amount",
    cell: ({ row }) => (
      <span className="font-medium tabular-nums">
        {formatMoney(row.getValue("amount"))}đ
      </span>
    ),
    header: ({ column }) => <SortableColumn column={column} title="Số tiền" />,
  },
  {
    accessorKey: "note",
    cell: ({ row }) => row.getValue("note") || "—",
    enableSorting: false,
    header: "Ghi chú",
  },
  {
    accessorKey: "status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
    enableSorting: false,
    header: "Trạng thái",
  },
  {
    accessorKey: "createdAt",
    cell: ({ row }) => <DateColumn accessorKey="createdAt" row={row} />,
    header: "Ngày gửi",
  },
  {
    cell: ({ row }) => {
      if (row.getValue("status") !== "PENDING") {
        return <span className="text-slate-400 text-xs">Đã xử lý</span>;
      }
      return <WithdrawalActions row={row} />;
    },
    enableSorting: false,
    header: "Thao tác",
    id: "actions",
  },
];
