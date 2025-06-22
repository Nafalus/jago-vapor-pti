import React from "react";

export function StarRating({
    value,
    max = 5,
    className = "",
}: {
    value: number,
    max?: number,
    className?: string,
}) {
    return (
        <span className={`flex gap-0.5 ${className}`}>
            {Array.from({ length: max }).map((_, i) => (
                <span key={i} className={i < Math.round(value) ? "text-yellow-400" : "text-gray-300"}>
                    ★
                </span>
            ))}
        </span>
    );
}
