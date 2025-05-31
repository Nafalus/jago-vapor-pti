import { ColumnDef } from "@tanstack/react-table";
import { Products } from "@/types";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import DeleteData from "@/components/DeleteData";
import Edit from "../Edit";
import { FormatRupiah } from "@arismun/format-rupiah";

export const columns: ColumnDef<Products>[] = [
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
            const category = row.original.category_product;
            return category ? category.name : "Unknown";
        },
    },
    {
        accessorKey: "name",
        header: ({ column }) => {
            return (
                <Button
                    variant="tableHeader"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Nama Produk
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        sortingFn: "text",
    },
    {
        accessorKey: "price",
        header: ({ column }) => {
            return (
                <Button
                    variant="tableHeader"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Harga Poduk
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            return <FormatRupiah value={row.getValue("price")} />;
        },
    },
    {
        accessorKey: "stock",
        header: ({ column }) => {
            return (
                <Button
                    variant="tableHeader"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Stock
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        sortingFn: "text",
    },
    {
        accessorKey: "image",
        header: "Gambar",
        cell: ({ row }) => {
            return (
                <img
                    className="size-32 md:size-20 rounded-lg object-contain"
                    src={
                        window.location.origin +
                        "/storage/" +
                        row.getValue("image")
                    }
                    alt=""
                />
            );
        },
    },
    {
        id: "actions",
        enableHiding: false,
        header: "Actions",
        cell: ({ row }) => {
            const product = row.original;

            return (
                <div className="flex items-center gap-2">
                    <Edit product={product} />
                    <DeleteData
                        paramId={`/admin/product/${product.id}`}
                    />
                </div>
            );
        },
    },
];
