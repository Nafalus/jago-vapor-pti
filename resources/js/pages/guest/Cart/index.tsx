import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { CartItem, PageProps } from '@/types';
import Navbar from '@/components/user/Navbar';
import Footer from '@/components/user/Footer';
import { FormatRupiah } from '@arismun/format-rupiah';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface Props extends PageProps {
    carts: CartItem[];
}

export default function Cart({ carts }: Props) {
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [quantities, setQuantities] = useState<Record<number, number>>({});
    const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

    useEffect(() => {
        const initial = Object.fromEntries(carts.map(item => [item.id, item.quantity]));
        setQuantities(initial);
    }, [carts]);

    const toggleSelect = (id: number) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleSelectAll = () => {
        if (selectedIds.length === carts.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(carts.map(item => item.id));
        }
    };

    const updateQuantity = (id: number, qty: number) => {
        if (qty < 1) {
            setDeleteConfirmId(id);
            return;
        }
        setQuantities(prev => ({ ...prev, [id]: qty }));
        router.put(route('cart.update', id), { quantity: qty }, { preserveScroll: true });
    };

    const deleteCart = (id: number) => {
        router.delete(route('cart.destroy', id), {
            onFinish: () => setDeleteConfirmId(null),
        });
    };

    const totalSelected = carts
        .filter(cart => selectedIds.includes(cart.id))
        .reduce((sum, item) => sum + (item.product?.price || 0) * (quantities[item.id] || 0), 0);

    const handleCheckout = () => {
        if (selectedIds.length === 0) return;
        router.get(route('checkout.page', { cart_ids: selectedIds.join(',') }));
    };

    return (
        <>
            <Head title="Keranjang" />
            <Navbar />

            <div className="pt-28 pb-16 px-4 min-h-screen bg-[#0c0c0c] text-white">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-2xl font-bold mb-6">Keranjang Saya</h1>

                    {carts.length === 0 ? (
                        <p className="text-gray-400">Keranjang kamu kosong.</p>
                    ) : (
                        <>
                            <div className="mb-4">
                                <label className="inline-flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.length === carts.length}
                                        onChange={toggleSelectAll}
                                    />
                                    <span className="text-sm">Pilih Semua</span>
                                </label>
                            </div>

                            <div className="space-y-4">
                                {carts.map(item => (
                                    <div
                                        key={item.id}
                                        className="bg-[#1a1a1a] rounded-xl p-4 flex items-center justify-between gap-4 shadow"
                                    >
                                        <div className="flex items-center gap-4">
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(item.id)}
                                                onChange={() => toggleSelect(item.id)}
                                            />
                                            <img
                                                src={item.product.image ? `/storage/${item.product.image}` : '/placeholder.png'}
                                                alt={item.product.name}
                                                className="w-16 h-16 object-cover rounded-md"
                                            />
                                            <div>
                                                <h2 className="text-base font-semibold">{item.product.name}</h2>
                                                <p className="text-sm text-gray-400">
                                                    Harga: <FormatRupiah value={item.product.price} />
                                                </p>
                                                <div className="flex items-center mt-1 gap-2">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, (quantities[item.id] || 1) - 1)}
                                                        className="px-2 bg-gray-700 text-white rounded"
                                                    >-</button>
                                                    <span className="w-6 text-center">{quantities[item.id] || 1}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, (quantities[item.id] || 1) + 1)}
                                                        className="px-2 bg-gray-700 text-white rounded"
                                                    >+</button>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="font-bold text-green-400">
                                            <FormatRupiah value={item.product.price * (quantities[item.id] || 1)} />
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between items-center gap-4">
                                <span className="text-lg font-semibold">
                                    Total Bayar: <FormatRupiah value={totalSelected} />
                                </span>
                                <button
                                    onClick={handleCheckout}
                                    disabled={selectedIds.length === 0}
                                    className={`px-6 py-2 rounded-md text-white font-semibold ${selectedIds.length > 0 ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 cursor-not-allowed'}`}
                                >
                                    Lanjut Pembayaran
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <Footer />

            <AlertDialog open={deleteConfirmId !== null} onOpenChange={() => setDeleteConfirmId(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Hapus Produk?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Apakah kamu yakin ingin menghapus produk ini dari keranjang?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Batal</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteCart(deleteConfirmId!)}>
                            Hapus
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
