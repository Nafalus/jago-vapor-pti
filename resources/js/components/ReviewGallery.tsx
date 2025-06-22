import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface MediaItem {
    type: "image" | "video";
    path: string;
}

interface ReviewGalleryProps {
    media: MediaItem[];
}

export default function ReviewGallery({ media }: ReviewGalleryProps) {
    const [open, setOpen] = useState(false);
    const [activeIdx, setActiveIdx] = useState(0);

    if (!media || media.length === 0) return null;

    const handleOpen = (idx: number) => {
        setActiveIdx(idx);
        setOpen(true);
    };

    const handlePrev = () => setActiveIdx(idx => (idx === 0 ? media.length - 1 : idx - 1));
    const handleNext = () => setActiveIdx(idx => (idx === media.length - 1 ? 0 : idx + 1));

    return (
        <>
            <div className="flex gap-2 mt-2">
                {media.map((m, idx) =>
                    m.type === "image" ? (
                        <img
                            key={idx}
                            src={`/storage/${m.path}`}
                            className={`w-16 h-16 object-cover rounded cursor-pointer ${idx === activeIdx && open ? "ring-2 ring-primary-500" : ""}`}
                            onClick={() => handleOpen(idx)}
                        />
                    ) : (
                        <div
                            key={idx}
                            className={`relative w-16 h-16 rounded overflow-hidden bg-black cursor-pointer flex items-center justify-center ${idx === activeIdx && open ? "ring-2 ring-primary-500" : ""}`}
                            onClick={() => handleOpen(idx)}
                        >
                            <video src={`/storage/${m.path}`} className="w-full h-full object-cover" />
                            <span className="absolute inset-0 flex items-center justify-center text-white text-2xl">▶</span>
                        </div>
                    )
                )}
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-3xl bg-black flex flex-col items-center">
                    <div className="flex items-center justify-center w-full">
                        <button onClick={handlePrev} className="p-2 text-white text-2xl">&lt;</button>
                        <div className="w-[400px] h-[400px] flex items-center justify-center">
                            {media[activeIdx].type === "image" ? (
                                <img src={`/storage/${media[activeIdx].path}`} className="max-w-full max-h-full object-contain rounded" />
                            ) : (
                                <video
                                    key={media[activeIdx].path + open}
                                    src={`/storage/${media[activeIdx].path}?t=${Date.now()}`}
                                    controls
                                    preload="auto"
                                    className="max-w-full max-h-full object-contain rounded bg-black"
                                />
                            )}
                        </div>
                        <button onClick={handleNext} className="p-2 text-white text-2xl">&gt;</button>
                    </div>
                    <div className="flex gap-2 mt-4">
                        {media.map((m, idx) =>
                            m.type === "image" ? (
                                <img
                                    key={idx}
                                    src={`/storage/${m.path}`}
                                    className={`w-12 h-12 object-cover rounded cursor-pointer border-2 ${idx === activeIdx ? "border-primary-500" : "border-transparent"}`}
                                    onClick={() => setActiveIdx(idx)}
                                />
                            ) : (
                                <div
                                    key={idx}
                                    className={`relative w-12 h-12 rounded overflow-hidden bg-black cursor-pointer flex items-center justify-center border-2 ${idx === activeIdx ? "border-primary-500" : "border-transparent"}`}
                                    onClick={() => setActiveIdx(idx)}
                                >
                                    <video src={`/storage/${m.path}`} className="w-full h-full object-cover" />
                                    <span className="absolute inset-0 flex items-center justify-center text-white text-lg">▶</span>
                                </div>
                            )
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
