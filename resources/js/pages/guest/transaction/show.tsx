import React from "react";
import { Head, Link } from "@inertiajs/react";
import { Transaction } from "@/types";
import Navbar from "@/components/user/Navbar";
import Footer from "@/components/user/Footer";


interface Props {
    transaction: Transaction;
}

export default function TransactionShow({ transaction }: Props) {
    return (
        <>
            <Head title="Transaksi" />
            <Navbar />
            <div className="flex min-h-screen flex-col items-center bg-[#222222] p-6 pt-20 text-white lg:justify-center lg:p-8">
                <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl mt-20 p-6 text-black">

                    <div className="mb-6">
                        <Link
                            href={route("transaction.index")}
                            className="inline-block text-sm font-medium text-blue-600 hover:underline"
                        >
                            ← Kembali ke daftar transaksi
                        </Link>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-xl font-bold mb-4">Detail Transaksi</h2>
                        <div className="space-y-2">
                            <div>
                                <strong>Kode:</strong> {transaction.code}
                            </div>
                            <div>
                                <strong>Status:</strong>{" "}
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${transaction.status === "selesai"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-yellow-100 text-yellow-800"
                                        }`}
                                >
                                    {transaction.status.toUpperCase()}
                                </span>
                            </div>
                            <div>
                                <strong>Total:</strong> Rp{" "}
                                {parseInt(transaction.total).toLocaleString()}
                            </div>
                            <div>
                                <strong>Alamat:</strong> {transaction.address}
                            </div>
                            {transaction.notes && (
                                <div>
                                    <strong>Catatan:</strong> {transaction.notes}
                                </div>
                            )}
                            <div>
                                <strong>Tanggal Dibuat:</strong>{" "}
                                {new Date(transaction.created_at).toLocaleString("id-ID")}
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold mb-4">Produk dalam Transaksi</h2>
                        <div className="overflow-x-auto rounded-lg border border-gray-300">
                            <table className="w-full table-auto text-sm text-left">
                                <thead className="bg-gray-100 text-gray-700">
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
                                                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                                            >
                                                <td className="p-3">{index + 1}</td>
                                                <td className="p-3">{item.product_name}</td>
                                                <td className="p-3">
                                                    Rp {parseInt(item.product_price).toLocaleString()}
                                                </td>
                                                <td className="p-3">{item.quantity}</td>
                                                <td className="p-3">
                                                    Rp {parseInt(item.subtotal).toLocaleString()}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className="text-center p-6 text-gray-500">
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
            <Footer />
        </>
    );
}
