// resources/js/pages/guest/Checkout.tsx
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { CartItem } from '@/types';
import Navbar from '@/components/user/Navbar';
import Footer from '@/components/user/Footer';
import { FormatRupiah } from '@arismun/format-rupiah';

interface Props {
    carts: CartItem[];
    cart_ids: string[];
}

export default function CheckoutPage({ carts, cart_ids }: Props) {
    const [address, setAddress] = useState('');
    const [notes, setNotes] = useState('');
    const total = carts.reduce((sum, item) =>
        sum + (item.product?.price || 0) * (item.quantity || 0), 0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(route('transaction.store'), {
            cart_ids: cart_ids,
            address,
            notes,
        });
    };

    return (
        <>
            <Head title="Checkout" />
            <Navbar />
            <div className="pt-28 pb-16 px-4 min-h-screen bg-[#0c0c0c] text-white">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-2xl font-bold mb-6">Checkout</h1>
                    <div className="bg-[#1a1a1a] rounded-xl p-6 shadow space-y-6">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block mb-1 text-sm font-medium">Alamat Pengiriman</label>
                                <textarea
                                    required
                                    className="w-full p-2 rounded bg-[#222] border border-gray-700"
                                    rows={3}
                                    value={address}
                                    onChange={e => setAddress(e.target.value)}
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-1 text-sm font-medium">Catatan (opsional)</label>
                                <input
                                    className="w-full p-2 rounded bg-[#222] border border-gray-700"
                                    value={notes}
                                    onChange={e => setNotes(e.target.value)}
                                />
                            </div>
                            <div className="mb-4">
                                <h2 className="font-semibold mb-2">Produk yang Dibeli</h2>
                                <div className="divide-y divide-gray-700">
                                    {carts.map(item => (
                                        <div key={item.id} className="py-3 flex justify-between items-center">
                                            <div>
                                                <div className="font-medium">{item.product?.name}</div>
                                                <div className="text-xs text-gray-400">
                                                    Qty: {item.quantity} x <FormatRupiah value={item.product?.price || 0} />
                                                </div>
                                            </div>
                                            <div className="font-bold text-green-400">
                                                <FormatRupiah value={(item.product?.price || 0) * (item.quantity || 0)} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 mt-2 flex justify-between border-t border-gray-700">
                                    <span className="font-semibold">Total</span>
                                    <span className="font-bold text-green-400"><FormatRupiah value={total} /></span>
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full mt-4 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 font-bold"
                            >
                                Bayar Sekarang
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
