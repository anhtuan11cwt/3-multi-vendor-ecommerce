"use client";

import SortableColumn from "@/components/data-table/data-table-columns/sortable-column";
import { Checkbox } from "@/components/ui/checkbox";

function formatMoney(value) {
  return Number(value ?? 0).toLocaleString("vi-VN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
}

// Quản trị viên: số dư từng nông dân để đối chiếu trước khi duyệt rút tiền
export const balanceColumns = [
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
    accessorKey: "name",
    header: ({ column }) => <SortableColumn column={column} title="Nông dân" />,
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "grossSales",
    cell: ({ row }) => (
      <span className="tabular-nums">
        {formatMoney(row.getValue("grossSales"))}đ
      </span>
    ),
    header: ({ column }) => (
      <SortableColumn column={column} title="Tổng doanh thu" />
    ),
  },
  {
    accessorKey: "commission",
    cell: ({ row }) => (
      <span className="text-red-600 tabular-nums dark:text-red-400">
        −{formatMoney(row.getValue("commission"))}đ
      </span>
    ),
    header: "Hoa hồng (10%)",
  },
  {
    accessorKey: "pendingWithdrawals",
    cell: ({ row }) => (
      <span className="tabular-nums">
        {formatMoney(row.getValue("pendingWithdrawals"))}đ
      </span>
    ),
    header: "Đã yêu cầu rút",
  },
  {
    accessorKey: "availableBalance",
    cell: ({ row }) => (
      <span className="font-medium tabular-nums">
        {formatMoney(row.getValue("availableBalance"))}đ
      </span>
    ),
    header: ({ column }) => (
      <SortableColumn column={column} title="Số dư khả dụng" />
    ),
  },
];
