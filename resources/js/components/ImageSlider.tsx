import React, { useRef, useEffect } from "react";

interface ImageSliderProps {
    images: { src: string; alt: string }[];
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images }) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        let scrollAmount = 0;

        const autoScroll = () => {
            if (scrollContainer) {
                scrollAmount += 1;
                if (scrollAmount >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
                    scrollAmount = 0;
                }
                scrollContainer.scrollTo({
                    left: scrollAmount,
                    behavior: "smooth",
                });
            }
        };

        const interval = setInterval(autoScroll, 30);
        return () => clearInterval(interval);
    }, []);

    return (
        <div
            ref={scrollRef}
            className="flex overflow-x-auto space-x-7 no-scrollbar scroll-smooth"
        >
            {images.map((img, index) => (
                <img
                    key={index}
                    src={img.src}
                    alt={img.alt}
                    className="h-36 w-auto min-w-[160px] flex-shrink-0 bg-white dark:bg-zinc-800 p-6 rounded-2xl object-contain shadow-lg transition-transform duration-300 hover:scale-105"
                />
            ))}
        </div>
    );
};

export default ImageSlider;
