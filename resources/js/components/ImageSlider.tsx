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
            className="flex overflow-x-auto space-x-7 no-scrollbar scroll-smooth "
        >
            {images.map((img, index) => (
                <img
                    key={index}
                    src={img.src}
                    alt={img.alt}
                    className="h-12 w-auto sm:h-16 md:h-20 flex-shrink-0 bg-amber-700 p-2 rounded-md object-contain transition-all duration-200"
                />
            ))}
        </div>
    );
};

export default ImageSlider;
