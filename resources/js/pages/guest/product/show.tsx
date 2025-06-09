import { Head, Link, router } from '@inertiajs/react';
import Navbar from '@/components/user/Navbar';
import Footer from '@/components/user/Footer';
import { Products } from '@/types';
import { FormatRupiah } from '@arismun/format-rupiah';

interface ShowProps {
    product: Products;
    isGuest: boolean;
}

export default function Show({ product, isGuest }: ShowProps) {
    const handleAddToCart = () => {
        router.post(route('cart.store'), {
            product_id: product.id,
        });
    };

    return (
        <>
            <Head title={product.name} />
            <Navbar />

            <div className="pt-28 pb-10 px-4 bg-[#0c0c0c] min-h-screen text-white">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#1a1a1a] rounded-2xl shadow-2xl p-6">

                    {/* Gambar Produk */}
                    <div className="md:col-span-5">
                        <div className="w-full h-[360px] rounded-lg border border-gray-700 overflow-hidden bg-black">
                            <img
                                src={product.image ? `/storage/${product.image}` : '/placeholder.png'}
                                alt={product.name}
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </div>

                    <div className="md:col-span-7 flex flex-col justify-between">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold mb-3 text-white">{product.name}</h1>

                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex items-center gap-4 mb-3 mt-4">
                                    <span className="text-xs px-2 py-1 bg-blue-900 text-blue-200 rounded">Stok: {product.stock}</span>
                                </div>

                                <span className="text-2xl font-bold text-green-400">
                                    <FormatRupiah value={product.price}/>
                                </span>
                                <span className="text-xs px-2 py-1 bg-yellow-400 text-black rounded-md font-semibold">
                                    Diskon
                                </span>
                            </div>

                            <div className="bg-[#2a2a2a] p-4 rounded-lg text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                                {product.description}
                            </div>
                        </div>

                        <div className="mt-6 flex gap-4">
                            {isGuest ? (
                                <Link
                                    href={route('login')}
                                    className="flex-1 py-3 bg-gray-600 text-center text-sm font-bold rounded-md text-white hover:bg-gray-500 transition"
                                >
                                    Login untuk Membeli
                                </Link>
                            ) : (
                                <>
                                    <button
                                        onClick={handleAddToCart}
                                        className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition"
                                    >
                                        + Keranjang
                                    </button>
                                    <button
                                        type="button"
                                        className="flex-1 py-3 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 transition"
                                    >
                                        Beli Sekarang
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
