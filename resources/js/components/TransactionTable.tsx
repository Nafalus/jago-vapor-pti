import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface TransactionTableProps {
    data: Array<{
        id: number;
        code: string;
        status: string;
        total: number;
        created_at: string;
        details: Array<{ product_name: string; quantity: number }>;
    }>;
}

export function TransactionTable({ data }: TransactionTableProps) {
    return (
        <div className="rounded-xl bg-[#18181b] p-4 shadow-xl overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-white">Kode</TableHead>
                        <TableHead className="text-white">Tanggal</TableHead>
                        <TableHead className="text-white">Total</TableHead>
                        <TableHead className="text-white">Status</TableHead>
                        <TableHead className="text-white">Produk</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((trx) => (
                        <TableRow key={trx.id}>
                            <TableCell className="font-semibold text-white">{trx.code}</TableCell>
                            <TableCell className="text-gray-300">
                                {new Date(trx.created_at).toLocaleString("id-ID")}
                            </TableCell>
                            <TableCell className="font-bold text-green-400">
                                Rp {trx.total.toLocaleString()}
                            </TableCell>
                            <TableCell>
                                <Badge
                                    className={
                                        trx.status === "pending"
                                            ? "bg-yellow-500"
                                            : trx.status === "paid"
                                                ? "bg-green-600"
                                                : "bg-gray-500"
                                    }
                                >
                                    {trx.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-gray-200">
                                {trx.details
                                    .map((d) => `${d.product_name} ×${d.quantity}`)
                                    .join(", ")}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
