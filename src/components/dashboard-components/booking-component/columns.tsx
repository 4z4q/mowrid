"use client";

import { CircleCheck, CircleX, Loader2, StopCircle } from "lucide-react";

import { DataTableColumnHeader } from "@/components/dashboard-components/shared/data-table-column-header";
import { ColumnDef } from "@tanstack/react-table";
import { ReactElement } from "react";
import { DataTableRowActions } from "./data-table-row-actions";

export type AdminBooking = {
  id: string;
  firstName: string;
  lastName: string;
  customerEmail: string;
  customerPhon: string;
  serviceName: string;
  start_date: Date;
  end_date: Date;
  date: Date;
  start_time: string;
  end_time: string;
  totalPrice: number;
  status: string;
  payment_method: string;
  booking_type: string;
  createdAt: Date;
};

export const columns: ColumnDef<AdminBooking>[] = [
  // {
  //   accessorKey: "id",
  //   header: ({ column }) => (
  //     <DataTableColumnHeader column={column} title="رقم الحجز" />
  //   ),
  // },
  {
    accessorKey: "customerEmail",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="الايميل" />
    ),
  },
  {
    accessorKey: "firstName",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="الاسم الأول" />
    ),
  },
  {
    accessorKey: "serviceName",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="الخدمة" />
    ),
  },

  {
    accessorKey: "start_date",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="تاريخ المناسبة" />
    ),
    cell: ({ row }) => {
      const date = new Date(row.getValue("start_date"));
      return <div>{date.toLocaleDateString("ar-EG")}</div>;
    },
  },
  // {
  //   accessorKey: "paymentMethod",
  //   header: ({ column }) => (
  //     <DataTableColumnHeader column={column} title="طريقة الدفع" />
  //   ),
  // },
  {
    accessorKey: "totalPrice",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="المبلغ" />
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("totalPrice"));
      const formatted = new Intl.NumberFormat("ar-YE", {
        style: "currency",
        currency: "YER",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="الحالة" />
    ),
    cell: ({ row }) => {
      const status = row.getValue("status") as string;

      const statusIcons: Record<string, ReactElement> = {
        pending: <StopCircle className="h-4 w-4 text-yellow-500" />,
        // processing: <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />,
        approved: <CircleCheck className="h-4 w-4 text-green-500" />,
        rejected: <CircleX className="h-4 w-4 text-red-500" />,
      };

      return statusIcons[status] || null;
    },
  },

  {
    id: "actions",

    cell: ({ row }) => <DataTableRowActions row={row} />,

    // return (
    // <DropdownMenu>
    //   <DropdownMenuTrigger asChild>
    //     <Button variant="ghost" className="h-8 w-8 p-0">
    //       <span className="sr-only">Open menu</span>
    //       <MoreHorizontal className="h-4 w-4" />
    //     </Button>
    //   </DropdownMenuTrigger>
    //   <DropdownMenuContent align="end">
    //     <DropdownMenuLabel>إجراءات</DropdownMenuLabel>
    //     <DropdownMenuItem
    //       onClick={() => navigator.clipboard.writeText(booking.id)}
    //     >
    //       نسخ رقم الحجز
    //     </DropdownMenuItem>
    //     <DropdownMenuSeparator />
    //     <DropdownMenuItem>عرض بيانات العميل</DropdownMenuItem>
    //     <DropdownMenuItem>تفاصيل الحجز</DropdownMenuItem>
    //   </DropdownMenuContent>
    // </DropdownMenu>
    // );
  },
];
