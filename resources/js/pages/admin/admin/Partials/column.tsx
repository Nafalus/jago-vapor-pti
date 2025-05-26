import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from "lucide-react";
import Edit from "@/pages/admin/admin/Edit";
import DeleteData from '@/components/DeleteData';
import { AdminUser } from '@/types';

export const columns: ColumnDef<AdminUser>[] = [
    {
        id: "No",
        header: "No",
        cell: ({ table, row }) =>
            table.getSortedRowModel().rows.findIndex(r => r.id === row.id) + 1,
        enableSorting: false,
        enableHiding: false,
        sortUndefined: false,
    },
    {
        accessorKey: "name",
        header: ({ column }) => (
            <Button
                variant="tableHeader"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Nama Lengkap
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "username",
        header: ({ column }) => (
            <Button
                variant="tableHeader"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Username
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        accessorKey: "email",
        header: ({ column }) => (
            <Button
                variant="tableHeader"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Email
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        id: "category",
        header: ({ column }) => (
            <Button
                variant="tableHeader"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Kategori Admin
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
        cell: ({ row }) => {
            const category = row.original.category_admin;
            return category ? category.name : "Unknown";
        },
    },
    {
        id: "actions",
        enableHiding: false,
        header: "Actions",
        cell: ({ row }) => {
            const admin = row.original;

            return (
                <div className="flex items-center gap-2">
                    <Edit admin={admin} />{" "}
                    <DeleteData paramId={`/admin/admin-user/${admin.id}`} />
                </div>
            );
        },
    },
];
