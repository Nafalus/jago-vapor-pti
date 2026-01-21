import React from "react";
import { Head, Link } from "@inertiajs/react";
import { Transaction } from "@/types";
import AppLayout from "@/layouts/app-layout";
import { FormatRupiah } from "@arismun/format-rupiah";

interface Props {
    transaction: Transaction;
}

export default function TransactionShow({ transaction }: Props) {
    const isCompleted = transaction.status === "selesai";

    return (
        <AppLayout>
            <Head title={`Transaksi #${transaction.code}`} />

            <div className="flex min-h-screen flex-col items-center bg-white dark:bg-[#0c0c0c] p-4 lg:p-8 pt-16 text-black dark:text-white">
                <div className="w-full max-w-5xl bg-white dark:bg-zinc-900 shadow-lg rounded-xl p-6 md:p-8 space-y-6 transition-colors">

                    {/* Tombol Kembali */}
                    <div>
                        <Link
                            href={route("admin.transaction.index")}
                            className="inline-block text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            ← Kembali ke daftar transaksi
                        </Link>
                    </div>

                    {/* Detail Transaksi */}
                    <div>
                        <h2 className="text-xl font-bold mb-4">Detail Transaksi</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div><strong>Kode:</strong> {transaction.code}</div>
                            <div><strong>Nama Pemesan:</strong> {transaction.user.name}</div>

                            <div>
                                <strong>Status:</strong>{" "}
                                <span
                                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide
                                    ${isCompleted
                                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                        : transaction.status === "pending"
                                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                                            : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                                    }`}
                                >
                                    {transaction.status}
                                </span>
                            </div>

                            {/* Tanggal status selesai (opsi darurat) */}
                            {isCompleted && (
                                <div>
                                    <strong>Tanggal Pembayaran:</strong>{" "}
                                    {new Date(transaction.updated_at).toLocaleString("id-ID")}
                                </div>
                            )}

                            <div>
                                <strong>Total:</strong>{" "}
                                <FormatRupiah value={parseInt(transaction.total)} />
                            </div>

                            <div><strong>Alamat:</strong> {transaction.address}</div>

                            {transaction.notes && (
                                <div><strong>Catatan:</strong> {transaction.notes}</div>
                            )}

                            <div>
                                <strong>Tanggal Dibuat:</strong>{" "}
                                {new Date(transaction.created_at).toLocaleString("id-ID")}
                            </div>
                        </div>
                    </div>

                    {/* Tabel Produk */}
                    <div>
                        <h2 className="text-xl font-bold mb-4">Produk dalam Transaksi</h2>

                        <div className="overflow-x-auto rounded-lg border border-gray-300 dark:border-gray-700">
                            <table className="w-full table-auto text-sm text-left border-t dark:border-gray-600">
                                <thead className="bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-white">
                                    <tr>
                                        <th className="p-3 font-semibold">#</th>
                                        <th className="p-3 font-semibold">Produk</th>
                                        <th className="p-3 font-semibold">Harga</th>
                                        <th className="p-3 font-semibold">Jumlah</th>
                                        <th className="p-3 font-semibold">Subtotal</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {transaction.details.length > 0 ? (
                                        transaction.details.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className={
                                                    index % 2 === 0
                                                        ? "bg-white dark:bg-zinc-900"
                                                        : "bg-gray-50 dark:bg-zinc-800"
                                                }
                                            >
                                                <td className="p-3">{index + 1}</td>
                                                <td className="p-3">{item.product_name}</td>
                                                <td className="p-3">
                                                    <FormatRupiah value={parseInt(item.product_price)} />
                                                </td>
                                                <td className="p-3">{item.quantity}</td>
                                                <td className="p-3">
                                                    <FormatRupiah value={parseInt(item.subtotal)} />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="text-center p-6 text-gray-500 dark:text-gray-400"
                                            >
                                                Tidak ada data produk dalam transaksi ini.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
