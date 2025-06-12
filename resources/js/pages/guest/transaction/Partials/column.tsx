import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from "lucide-react";
import { Transaction } from '@/types';

export const columns: ColumnDef<Transaction>[] = [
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
        accessorKey: "code",
        header: ({ column }) => (
            <Button
                variant="tableHeader"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
                Code
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    },
    {
        id: "actions",
        enableHiding: false,
        header: "Actions",
        cell: ({ row }) => {
            const admin = row.original;

            return (
                <div className="flex items-center gap-2">
                    {/* <Edit admin={admin} />{" "}
                    <DeleteData paramId={`/admin/admin-user/${admin.id}`} /> */}
                </div>
            );
        },
    },
];
