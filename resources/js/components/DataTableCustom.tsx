import * as React from "react";
import {
    ColumnDef,
    ColumnFiltersState,
    FilterFn,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    SearchIcon,
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "./ui/table";
import NoData from "../../../public/img/no-data.png";
import { RankingInfo, rankItem } from "@tanstack/match-sorter-utils";
import { Button } from "./ui/button";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { useAppearance } from "@/hooks/use-appearance";

declare module "@tanstack/react-table" {
    interface FilterFns {
        fuzzy: FilterFn<unknown>;
    }
    interface FilterMeta {
        itemRank: RankingInfo;
    }
}

const fuzzyFilter: FilterFn<unknown> = (row, columnId, value, addMeta) => {
    const itemRank = rankItem(row.getValue(columnId), value);
    addMeta({
        itemRank,
    });
    return itemRank.passed;
};

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
}

export function DataTableCustom<TData, TValue>({
    columns,
    data,
}: DataTableProps<TData, TValue>) {
    const { appearance } = useAppearance();

    let isDark = appearance === "dark";
    if (appearance === "system" && typeof window !== "undefined") {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    const cardBgClass = isDark ? "bg-[#18181b]" : "bg-white";
    const thBgClass = "bg-gray-100";
    const tdBgClass = "bg-gray-100";
    const thTextClass = "text-black";
    const tdTextClass = "text-black";
    const borderClass = isDark ? "border-gray-800" : "border-gray-200";

    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] =
        React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({});
    const [rowSelection, setRowSelection] = React.useState({});
    const [globalFilter, setGlobalFilter] = React.useState("");

    const table = useReactTable({
        data,
        columns,
        filterFns: {
            fuzzy: fuzzyFilter,
        },
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        onGlobalFilterChange: setGlobalFilter,
        globalFilterFn: "fuzzy",
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            globalFilter,
        },
    });

    return (
        <Card className={`w-full max-w-full shadow-lg border ${borderClass} ${cardBgClass} rounded-2xl min-h-180`}>
            <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold">
                    Data Tabel
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-4">
                    <DebouncedInput
                        value={globalFilter ?? ""}
                        onChange={(value) => setGlobalFilter(String(value))}
                        className={tdTextClass}
                    />
                    <div className="flex items-center gap-2">
                        <select
                            className={`
                                rounded-md cursor-pointer pl-4 pr-8 
                                bg-white dark:bg-[#23272f]
                                text-black dark:text-white
                                text-sm border border-border h-[37px]
                            `}
                            value={table.getState().pagination.pageSize}
                            onChange={(e) => {
                                table.setPageSize(Number(e.target.value));
                            }}
                            defaultValue={10}
                        >
                            {[10, 20, 50, 100, 200].map((pageSize) => (
                                <option className="cursor-pointer" key={pageSize} value={pageSize}>
                                    Show {pageSize}
                                </option>
                            ))}
                        </select>

                        <DropdownMenu>
                            {/* <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="ml-auto h-[37px]" type="button">
                                    Columns <ChevronDown className="ml-2 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger> */}
                            <DropdownMenuContent align="end">
                                {table
                                    .getAllColumns()
                                    .filter((column) => column.getCanHide())
                                    .map((column) => (
                                        <DropdownMenuCheckboxItem
                                            key={column.id}
                                            className="capitalize"
                                            checked={column.getIsVisible()}
                                            onCheckedChange={(value) =>
                                                column.toggleVisibility(!!value)
                                            }
                                        >
                                            {column.id}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                {/* overflow-x-auto hanya untuk horizontal scroll */}
                <div className={`rounded-md border ${borderClass} overflow-x-auto`}>
                    <Table>
                        <TableHeader>
                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => (
                                        <TableHead key={header.id} className={`${thBgClass} ${thTextClass}`}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(header.column.columnDef.header, header.getContext())}
                                        </TableHead>
                                    ))}
                                </TableRow>
                            ))}
                        </TableHeader>
                        <TableBody>
                            {table.getRowModel().rows?.length ? (
                                table.getRowModel().rows.map((row) => (
                                    <TableRow
                                        key={row.id}
                                        data-state={row.getIsSelected() && "selected"}
                                        className={`${tdBgClass} ${tdTextClass}`}
                                    >
                                        {row.getVisibleCells().map((cell) => (
                                            <TableCell
                                                key={cell.id}
                                                className={`${tdBgClass} ${tdTextClass}`}
                                            >
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={columns.length}>
                                        <div className={`flex items-center flex-col gap-4 text-lg w-full justify-center my-6 min-h-[100px] ${tdTextClass}`}>
                                            <img src={NoData} className="size-40" alt="" />
                                            <span>
                                                Maaf data yang anda cari tidak ditemukan
                                            </span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                <div className="flex items-center justify-end space-x-2 py-4">
                    <div className="flex-1 text-sm text-muted-foreground">
                        {table.getFilteredSelectedRowModel().rows.length} of{" "}
                        {table.getFilteredRowModel().rows.length} row(s) selected.
                    </div>
                    <div className="gap-2 flex items-center">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.setPageIndex(0)}
                            disabled={!table.getCanPreviousPage()}
                        >First</Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        ><ChevronLeft className="size-4" /></Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        ><ChevronRight className="size-4" /></Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                            disabled={!table.getCanNextPage()}
                        >Last</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function DebouncedInput<T extends string | number>({
    value: initialValue,
    onChange,
    debounce = 0,
    className,
    ...props
}: {
    value: T;
    onChange: (value: T) => void;
    debounce?: number;
    className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange">) {
    const [value, setValue] = React.useState<T>(initialValue);

    React.useEffect(() => {
        setValue(initialValue);
    }, [initialValue]);

    React.useEffect(() => {
        const timeout = setTimeout(() => {
            onChange(value);
        }, debounce);

        return () => clearTimeout(timeout);
    }, [value, debounce, onChange]);

    return (
        <div className="relative">
            <Input
                {...props}
                placeholder="Filter..."
                value={value}
                onChange={(e) => setValue(e.target.value as T)}
                className={`
                    max-w-sm pl-8
                    bg-white text-black
                    dark:bg-neutral-900 dark:text-white
                    border border-border
                    ${className || ""}
                `}
            />
            <SearchIcon
                size={20}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
        </div>
    );
}
