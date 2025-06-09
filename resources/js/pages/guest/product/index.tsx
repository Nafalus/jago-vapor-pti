import { useState } from 'react';
import { router, Head, Link } from '@inertiajs/react';
import Navbar from '@/components/user/Navbar';
import Footer from '@/components/user/Footer';
import { Products, CategoryProduct } from '@/types';
import { FormatRupiah } from '@arismun/format-rupiah';

interface PageProps {
    products: Products[];
    categories: CategoryProduct[];
    activeCategory: string | null;
    isGuest: boolean;
}

export default function Index({ products, categories, activeCategory, isGuest }: PageProps) {
    const [selectedSlug, setSelectedSlug] = useState<string | null>(activeCategory);

    const handleCategoryClick = (slug: string | null) => {
        setSelectedSlug(slug);

        router.get(
            `/produk${slug ? `?category=${slug}` : ''}`,
            {},
            {
                preserveScroll: true,
                preserveState: false,
            }
        );
    };

    const addToCart = (productId: number, e: React.MouseEvent) => {
        e.preventDefault(); // mencegah Link ke halaman produk
        router.post(route('cart.store'), {
            product_id: productId,
        });
    };

    return (
        <>
            <Head title="Produk" />
            <Navbar />

            <div className="flex flex-row pt-28 px-6 min-h-screen bg-black text-white gap-6">
                {/* Sidebar Kategori */}
                <aside className="w-full max-w-xs">
                    <div className="bg-white text-black rounded-2xl shadow-lg p-5 sticky top-28">
                        <h2 className="text-xl font-bold mb-4">Kategori</h2>
                        <ul className="space-y-3">
                            <li>
                                <button
                                    onClick={() => handleCategoryClick(null)}
                                    className={`w-full text-left px-4 py-2 rounded-xl transition ${selectedSlug === null
                                        ? 'bg-black text-white'
                                        : 'bg-gray-100 hover:bg-gray-200'
                                        }`}
                                >
                                    Semua Produk
                                </button>
                            </li>
                            {categories.map((cat) => (
                                <li key={cat.id}>
                                    <button
                                        onClick={() => handleCategoryClick(cat.slug)}
                                        className={`w-full text-left px-4 py-2 rounded-xl transition ${selectedSlug === cat.slug
                                            ? 'bg-black text-white'
                                            : 'bg-gray-100 hover:bg-gray-200'
                                            }`}
                                    >
                                        {cat.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* Daftar Produk */}
                <main className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.length === 0 ? (
                        <p className="col-span-full text-center text-gray-400">Tidak ada produk ditemukan.</p>
                    ) : (
                        products.map((product) => (
                            <Link
                                key={product.id}
                                href={route('product.show', product.slug)}
                                className="block h-full"
                            >
                                <div className="bg-white text-black p-3 rounded-xl shadow-md flex flex-col h-full min-h-[220px] max-h-[300px] transition hover:shadow-lg">
                                    <div className="w-full h-32 overflow-hidden rounded-lg">
                                        <img
                                            src={product.image ? `/storage/${product.image}` : '/placeholder.png'}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition hover:scale-105 duration-300"
                                        />
                                    </div>
                                    <h3 className="mt-3 text-base font-semibold line-clamp-1">{product.name}</h3>
                                    <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
                                    <p className="mt-auto pt-2 font-bold text-green-700">
                                        <FormatRupiah value={product.price} />
                                    </p>

                                    {!isGuest && (
                                        <button
                                            onClick={(e) => addToCart(product.id, e)}
                                            className="mt-3 w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                                        >
                                            Tambah ke Keranjang
                                        </button>
                                    )}
                                </div>
                            </Link>
                        ))
                    )}
                </main>
            </div>

            <Footer />
        </>
    );
}
