import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, Eye } from "lucide-react";
import { Transaction } from '@/types';
import { Link } from '@inertiajs/react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { FormatRupiah } from '@arismun/format-rupiah';
import { formatDate } from '@/lib/FormatDate';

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
        accessorKey: "total",
        header: ({ column }) => {
            return (
                <Button
                    variant="tableHeader"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Total Harga
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            return <FormatRupiah value={row.getValue("total")} />;
        },
    },
    {
        accessorKey: "status",
        header: ({ column }) => {
            return (
                <Button
                    variant="tableHeader"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Status
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        sortingFn: "text",
        cell: ({ row }) => {

            const statusColor: Record<string, string> = {
                selesai: "bg-green-100 text-green-700 border-green-300",
                pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
                gagal: "bg-red-100 text-red-700 border-red-300",
            };

            const status = String(row.getValue("status"));
            const style = statusColor[status] ?? "bg-gray-100 text-gray-800 border-gray-300";


            return (
                <span
                    className={`text-sm font-medium px-3 py-1 rounded-full border ${style}`}
                >
                    {String(status).toUpperCase()}
                </span>
            );
        },
    },
    {
        accessorKey: "created_at",
        header: ({ column }) => {
            return (
                <Button
                    variant="tableHeader"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Dibuat
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            return <span>{formatDate(row.getValue("created_at"))}</span>;
        },
    },
    {
        id: "actions",
        enableHiding: false,
        header: "Actions",
        cell: ({ row }) => {
            const invoice = row.original;

            return (
                <div className="flex items-center gap-2">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                                    asChild
                                >
                                    <Link href={route("transaction.show", invoice.code)}>
                                        <Eye className="h-4 w-4 text-gray-700 dark:text-white" />
                                    </Link>
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent className="bg-white text-black dark:bg-gray-800 dark:text-white border dark:border-gray-600">
                                <span>Lihat Detail</span>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
            );
        },
    }
];
