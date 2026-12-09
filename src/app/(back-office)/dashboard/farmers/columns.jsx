"use client";

import { Eye } from "lucide-react";
import Link from "next/link";
import ActionColumn from "@/components/data-table/data-table-columns/action-column";
import DateColumn from "@/components/data-table/data-table-columns/date-column";
import SortableColumn from "@/components/data-table/data-table-columns/sortable-column";
import StatusSelect from "@/components/data-table/data-table-columns/status-select";
import { Checkbox } from "@/components/ui/checkbox";
import { getRoleLabel } from "@/lib/role-labels";

export const columns = [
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
    header: ({ column }) => (
      <SortableColumn column={column} title="Tên nông dân" />
    ),
  },
  {
    accessorKey: "farmerProfile.code",
    header: "Mã nông dân",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "farmerProfile.phone",
    header: "Số điện thoại",
  },
  {
    accessorKey: "role",
    cell: ({ row }) => getRoleLabel(row.getValue("role")),
    header: "Vai trò",
  },
  {
    accessorKey: "status",
    cell: ({ row }) => <StatusSelect row={row} />,
    enableSorting: false,
    header: "Duyệt tài khoản",
  },
  {
    accessorKey: "plan",
    cell: ({ row }) => row.getValue("plan") || "—",
    header: "Gói dịch vụ",
  },
  {
    accessorKey: "farmerProfile.isActive",
    cell: ({ row }) => {
      const isActive = row.getValue("farmerProfile.isActive");
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium text-xs ${
            isActive
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
          }`}
        >
          {isActive ? "Hoạt động" : "Không hoạt động"}
        </span>
      );
    },
    header: "Hoạt động",
  },
  {
    accessorKey: "createdAt",
    cell: ({ row }) => <DateColumn accessorKey="createdAt" row={row} />,
    header: "Ngày tạo",
  },
  {
    cell: ({ row }) => (
      <Link
        aria-label={`Xem chi tiết ${row.original.name ?? "nông dân"}`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-lime-600 hover:bg-lime-50 hover:text-lime-700 dark:hover:bg-lime-950"
        href={`/dashboard/farmers/${row.original.id}`}
        title="Xem chi tiết"
      >
        <Eye className="h-4 w-4" />
      </Link>
    ),
    enableSorting: false,
    header: "Xem",
    id: "view",
  },
  {
    cell: ({ row }) => (
      <ActionColumn
        editEndpoint={`farmers/update/${row.original.id}`}
        endpoint={`farmers/${row.original.id}`}
        route="farmers"
        row={row}
        title="nông dân"
      />
    ),
    enableHiding: false,
    id: "actions",
  },
];
