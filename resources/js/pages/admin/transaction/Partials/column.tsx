import { Button } from '@/components/ui/button'
import { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown, ChevronDown, Eye } from "lucide-react";
import { Transaction } from '@/types';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import React from "react";
import { Link, router } from "@inertiajs/react";
import { formatDate } from '@/lib/FormatDate';
import { FormatRupiah } from '@arismun/format-rupiah';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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
                    size={"sm"}
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Status
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell(props) {
            const [position, setPosition] = React.useState<any>(
                props.row.getValue("status")
            );

            return (
                <div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                className={` flex items-center justify-center px-4 py-2 gap-2 hover:text-white ${props.row.getValue("status") === "pending"
                                    ? "bg-yellow-600 text-white hover:bg-yellow-700 "
                                    : "bg-green-600 text-white hover:bg-green-700"
                                    }`}
                                variant="outline"
                            >
                                {props.row.getValue("status")}
                                <ChevronDown className="mt-1" size={16} />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56">
                            <DropdownMenuLabel>Status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuRadioGroup
                                value={position}
                                onValueChange={setPosition}
                                className="text-xs"
                            >
                                <DropdownMenuRadioItem
                                    value="pending"
                                    onClick={() =>
                                        router.put(
                                            `/admin/transaction/${props.row.original.id}`,
                                            {
                                                status: "pending",
                                            },
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    Pending
                                </DropdownMenuRadioItem>
                                <DropdownMenuRadioItem
                                    value="selesai"
                                    onClick={() =>
                                        router.put(
                                            `/admin/transaction/${props.row.original.id}`,
                                            {
                                                status: "selesai",
                                            },
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    Selesai
                                </DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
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
                                    <Link href={route("admin.transaction.show", invoice.code)}>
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
