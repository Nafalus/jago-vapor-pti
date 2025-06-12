import { useState } from "react";

interface ImageWithLoaderProps {
    src: string;
    alt: string;
    className?: string;
}

export default function ImageWithLoader({ src, alt, className }: ImageWithLoaderProps) {
    const [loading, setLoading] = useState(true);

    return (
        <div className={`relative w-full h-full ${className}`}>
            {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200 animate-pulse z-10">
                    <div className="w-8 h-8 border-4 border-gray-300 border-t-green-600 rounded-full animate-spin"></div>
                </div>
            )}
            <img
                src={src}
                alt={alt}
                className={`w-full h-full object-cover transition duration-300 ${loading ? "opacity-0" : "opacity-100"}`}
                onLoad={() => setLoading(false)}
                onError={() => setLoading(false)}
                loading="lazy"
                draggable={false}
            />
        </div>
    );
}
