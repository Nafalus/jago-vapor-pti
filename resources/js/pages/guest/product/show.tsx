import { Head, Link, router } from '@inertiajs/react';
import Navbar from '@/components/user/Navbar';
import Footer from '@/components/user/Footer';
import { Products, ProductReview, PaginatedReviews } from '@/types';
import { FormatRupiah } from '@arismun/format-rupiah';
import ReviewGallery from '@/components/ReviewGallery';
import { StarRating } from '@/components/StarRating';

interface ShowProps {
    product: Products;
    isGuest: boolean;
    avgRating: number;
    reviewsCount: number;
    reviews: PaginatedReviews;
}

export default function Show({ product, isGuest, avgRating, reviewsCount, reviews }: ShowProps) {
    const handleAddToCart = () => {
        router.post(route('cart.store'), {
            product_id: product.id,
        });
    };

    return (
        <>
            <Head title={product.name} />
            <Navbar />

            <div className="pt-28 pb-10 px-4 bg-[#222222] min-h-screen text-white">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#070707] rounded-2xl shadow-2xl p-6">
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
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-2xl"><StarRating value={avgRating} /></span>
                                <span className="text-yellow-400 font-bold text-lg">{avgRating.toFixed(1)} / 5</span>
                                <span className="text-gray-400 ml-2 text-base">({reviewsCount} ulasan)</span>
                            </div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-xs px-2 py-1 bg-blue-900 text-blue-200 rounded">Stok: {product.stock}</span>
                                <span className="text-2xl font-bold text-green-400">
                                    <FormatRupiah value={product.price} />
                                </span>
                            </div>
                            <div
                                className="bg-[#2a2a2a] p-4 rounded-lg text-sm text-gray-300 leading-relaxed rich-content"
                                dangerouslySetInnerHTML={{ __html: product.description }}
                            />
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
                                <button
                                    onClick={handleAddToCart}
                                    className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition"
                                >
                                    + Keranjang
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* ULASAN PEMBELI */}
                <div className="max-w-4xl mx-auto mt-10">
                    <h2 className="text-2xl font-bold mb-5">Ulasan Pembeli</h2>
                    {(!reviews.data || reviews.data.length === 0) && (
                        <p className="text-gray-400 mb-4">Belum ada ulasan.</p>
                    )}
                    <div className="flex flex-col gap-6">
                        {reviews.data.map((review, idx) => (
                            <div key={review.id} className="bg-[#171717] rounded-xl p-6 shadow flex flex-col gap-2 border border-[#333]">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-lg font-bold uppercase">
                                        {review.user?.name?.[0] || "?"}
                                    </div>
                                    <div>
                                        <div className="font-bold text-base">{review.user?.name || "User"}</div>
                                        <div className="text-xs text-gray-400">{new Date(review.created_at).toLocaleDateString('id-ID')}</div>
                                    </div>
                                    <div className="flex items-center ml-auto gap-1">
                                        <StarRating value={review.rating} />
                                        <span className="ml-1 text-yellow-400 font-semibold">{review.rating} / 5</span>
                                    </div>
                                </div>
                                <div className="mb-2 text-gray-200">{review.review}</div>
                                {review.media && review.media.length > 0 && (
                                    <ReviewGallery media={review.media} />
                                )}
                            </div>
                        ))}
                    </div>
                    {/* PAGINASI */}
                    <div className="flex justify-center mt-6">
                        {reviews.links.map((link, i) => (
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
                                            preserveState: true,
                                        });
                                    }
                                }}
                                dangerouslySetInnerHTML={{ __html: link.label.replace('&raquo;', '›').replace('&laquo;', '‹') }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
