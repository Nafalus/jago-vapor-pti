import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { router } from "@inertiajs/react";

interface Props {
    product_id: number;
    transaction_id: number;
    onClose: () => void;
}

type MediaPreview = {
    file: File;
    url: string;
};

export default function FormRatingReview({ product_id, transaction_id, onClose }: Props) {
    const [rating, setRating] = useState(5);
    const [review, setReview] = useState("");
    const [media, setMedia] = useState<MediaPreview[]>([]);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Clean up object URLs on unmount
    useEffect(() => {
        return () => {
            media.forEach(m => URL.revokeObjectURL(m.url));
        };
    }, [media]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files).map(file => ({
                file,
                url: URL.createObjectURL(file),
            }));
            setMedia((prev) => [...prev, ...filesArray]);
        }
    };

    const removeMedia = (index: number) => {
        setMedia((prev) => {
            URL.revokeObjectURL(prev[index].url);
            return prev.filter((_, i) => i !== index);
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append("product_id", String(product_id));
        formData.append("transaction_id", String(transaction_id));
        formData.append("rating", String(rating));
        formData.append("review", review);
        media.forEach((m) => formData.append("media[]", m.file));

        router.post("/product-reviews", formData, {
            onSuccess: () => {
                setLoading(false);
                onClose();
            },
            onError: () => setLoading(false),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                        key={star}
                        onClick={() => setRating(star)}
                        className={`w-8 h-8 cursor-pointer ${star <= rating ? "text-yellow-400" : "text-gray-300"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <polygon points="9.9,2 7.1,7.5 1.1,8.3 5.8,12.7 4.6,18.6 9.9,15.6 15.2,18.6 14,12.7 18.7,8.3 12.7,7.5 " />
                    </svg>
                ))}
                <span className="ml-2 text-sm font-medium">{rating} / 5</span>
            </div>
            <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 focus:outline-none"
                placeholder="Tulis ulasan produk..."
                rows={3}
                required
            />
            <div>
                <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                />
                <Button type="button" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                    Upload Gambar/Video
                </Button>
                <div className="flex gap-2 flex-wrap mt-2">
                    {media.map((m, idx) => (
                        <div key={idx} className="relative w-20 h-20 rounded border flex items-center justify-center overflow-hidden bg-gray-100">
                            {m.file.type.startsWith("image") ? (
                                <img src={m.url} alt="" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full relative flex items-center justify-center bg-black">
                                    <video
                                        src={m.url}
                                        className="w-full h-full object-cover"
                                        preload="metadata"
                                        muted
                                        controls={false}
                                    />
                                    <span className="absolute inset-0 flex items-center justify-center text-white text-2xl bg-black/30">
                                        ▶
                                    </span>
                                </div>
                            )}
                            <button
                                type="button"
                                onClick={() => removeMedia(idx)}
                                className="absolute -top-2 -right-2 bg-red-600 rounded-full p-1 text-white"
                                aria-label="Hapus"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    ))}
                </div>

            </div>
            <div className="text-right">
                <Button type="submit" disabled={loading}>
                    {loading ? "Mengirim..." : "Kirim Rating"}
                </Button>
            </div>
        </form>
    );
}
