import { useState } from 'react';
import { router, Head, Link } from '@inertiajs/react';
import Navbar from '@/components/user/Navbar';
import Footer from '@/components/user/Footer';
import { Products, CategoryProduct, PaginatedProducts } from '@/types';
import { FormatRupiah } from '@arismun/format-rupiah';
import ImageWithLoader from '@/components/ImageWithLoader';
import { StarRating } from '@/components/StarRating';

interface PageProps {
    products: PaginatedProducts;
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
        e.preventDefault();
        router.post(route('cart.store'), {
            product_id: productId,
        });
    };

    return (
        <>
            <Head title="Produk" />
            <Navbar />

            <div className="flex flex-col md:flex-row pt-24 md:pt-28 px-2 sm:px-4 md:px-6 min-h-screen bg-[#222222] text-white gap-4 md:gap-6">
                <aside className="w-full md:max-w-xs mb-4 md:mb-0">
                    <div className="bg-white text-black rounded-2xl shadow-lg p-4 sm:p-5 sticky top-24">
                        <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Kategori</h2>
                        <ul className="space-y-2 sm:space-y-3">
                            <li>
                                <button
                                    onClick={() => handleCategoryClick(null)}
                                    className={`w-full text-left px-3 py-2 rounded-xl transition ${selectedSlug === null
                                        ? 'bg-[#222222] text-white'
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
                                        className={`w-full text-left px-3 py-2 rounded-xl transition ${selectedSlug === cat.slug
                                            ? 'bg-[#222222] text-white'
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

                <main className="flex-1 mb-20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {products.data.length === 0 ? (
                            <p className="col-span-full text-center text-gray-400">Tidak ada produk ditemukan.</p>
                        ) : (
                            products.data.map((product) => {
                                const rating = Number(product.reviews_avg_rating) || 0;

                                return (
                                    <Link
                                        key={product.id}
                                        href={route('product.show', product.slug)}
                                        className="block h-full"
                                    >
                                        <div className="bg-white text-black p-3 rounded-xl shadow-md flex flex-col h-full min-h-[200px] transition hover:shadow-lg">
                                            <div className="w-full h-32 sm:h-36 md:h-40 overflow-hidden rounded-lg flex items-center justify-center bg-gray-100">
                                                <ImageWithLoader
                                                    src={product.image ? `/storage/${product.image}` : '/placeholder.png'}
                                                    alt={product.name}
                                                    className="transition hover:scale-105 duration-300"
                                                />
                                            </div>
                                            <h3 className="mt-2 text-sm sm:text-base font-semibold line-clamp-1">{product.name}</h3>
                                            <div className="flex items-center gap-1 mt-1">
                                                <StarRating value={rating} />
                                                <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>
                                            </div>
                                            <div
                                                className="text-xs sm:text-sm text-gray-600 line-clamp-2 rich-content"
                                                dangerouslySetInnerHTML={{ __html: product.description }}
                                            />
                                            <p className="mt-auto pt-2 font-bold text-green-700">
                                                <FormatRupiah value={product.price} />
                                            </p>
                                            {!isGuest && (
                                                <button
                                                    onClick={(e) => addToCart(product.id, e)}
                                                    className="mt-3 w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-xs sm:text-sm"
                                                >
                                                    Tambah ke Keranjang
                                                </button>
                                            )}
                                        </div>
                                    </Link>
                                );
                            })
                        )}
                    </div>

                    <div className="flex justify-center mt-8">
                        {products.links.map((link, i) => (
                            <button
                                key={i}
                                disabled={!link.url}
                                className={`px-3 py-1 rounded mx-1 text-sm ${link.active
                                    ? 'bg-green-600 text-white'
                                    : 'bg-white text-black hover:bg-gray-200'
                                    } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                onClick={() => {
                                    if (link.url) {
                                        router.get(link.url, {}, {
                                            preserveScroll: true,
                                            preserveState: false,
                                        });
                                    }
                                }}
                                dangerouslySetInnerHTML={{ __html: link.label.replace('&raquo;', '›').replace('&laquo;', '‹') }}
                            />
                        ))}
                    </div>
                </main>
            </div>
            <Footer />
        </>
    );
}
