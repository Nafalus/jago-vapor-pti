import React, { useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { Transaction } from "@/types";
import Navbar from "@/components/user/Navbar";
import Footer from "@/components/user/Footer";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import FormRatingReview from "@/components/FormRatingReview";
import ReviewGallery from "@/components/ReviewGallery";

interface Props {
    transaction: Transaction;
}

export default function TransactionShow({ transaction }: Props) {
    const [open, setOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);

    const handleOpenRating = (item: any) => {
        setSelectedProduct(item);
        setOpen(true);
    };

    const handleClose = () => {
        setSelectedProduct(null);
        setOpen(false);
    };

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
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${transaction.status === "selesai"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                    }`}>
                                    {transaction.status.toUpperCase()}
                                </span>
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
                                        {transaction.status === "selesai" && (
                                            <th className="p-3 font-semibold">Aksi</th>
                                        )}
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
                                                {transaction.status === "selesai" && (
                                                    <td className="p-3">
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => handleOpenRating(item)}
                                                        >
                                                            {item.review ? "Lihat Review" : "Beri Rating"}
                                                        </Button>
                                                    </td>
                                                )}
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={transaction.status === "selesai" ? 6 : 5} className="text-center p-6 text-gray-500">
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

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {selectedProduct?.review ? "Review Kamu" : "Beri Rating & Ulasan"}
                        </DialogTitle>
                    </DialogHeader>
                    {selectedProduct && (
                        selectedProduct.review ? (
                            <div>
                                <div className="flex items-center gap-1 mb-2">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-8 h-8 ${i < selectedProduct.review.rating ? "text-yellow-400" : "text-gray-200"}`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <polygon points="9.9,2 7.1,7.5 1.1,8.3 5.8,12.7 4.6,18.6 9.9,15.6 15.2,18.6 14,12.7 18.7,8.3 12.7,7.5 " />
                                        </svg>
                                    ))}
                                    <span className="ml-2 text-lg">{selectedProduct.review.rating} / 5</span>
                                </div>
                                <div className="mb-2 text-gray-700 italic">{selectedProduct.review.review}</div>
                                {selectedProduct.review.media && selectedProduct.review.media.length > 0 && (
                                    <ReviewGallery media={selectedProduct.review.media} />
                                )}
                            </div>
                        ) : (
                            <FormRatingReview
                                product_id={selectedProduct.product_id || selectedProduct.id}
                                transaction_id={transaction.id}
                                onClose={handleClose}
                            />
                        )
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
