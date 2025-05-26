import { Button } from '@/components/ui/button'
import { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown } from "lucide-react";
import { CategoryAdmin } from '@/types';
import DeleteData from '@/components/DeleteData';
import Edit from "@/pages/admin/categoryAdmin/Edit";

export const columns: ColumnDef<CategoryAdmin>[] = [
    {
        id: "No",
        header: "No",
        cell: ({ table, row }) => {
            return table.getSortedRowModel().rows.findIndex(r => r.id === row.id) + 1;
        },
        enableSorting: false,
        enableHiding: false,
        sortUndefined: false,
    },
    {
        accessorKey: 'name',
        header: ({ column }) => {
            return (
                <Button
                    variant="tableHeader"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Nama Category Admin
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
    },
    {
        id: "actions",
        enableHiding: false,
        header: "Actions",
        cell: ({ row }) => {
            const category = row.original;

            return (
                <div className="flex items-center gap-2">
                    <Edit admin_category={category} />{" "}
                    <DeleteData paramId={`/admin/category-admin/${category.id}`} />
                </div>
            );
        },
    },
]
