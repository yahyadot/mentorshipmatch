"use client";
import { useState } from "react";

export default function PostCarousel({ media }) {
    const [index, setIndex] = useState(0);
    if (media.length === 0) return null;

    const item = media[index];
    const move = (step) => setIndex((index + step + media.length) % media.length);
    const arrow = "absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 text-navy font-bold";

    return (
        <div>
            <div className="relative h-96 bg-black rounded-lg overflow-hidden">
                {item.type.startsWith("video/") ? (
                    <video key={item.url} src={item.url} controls className="w-full h-full object-contain" />
                ) : (
                    <img src={item.url} alt={`Attachment ${index + 1}`} className="w-full h-full object-contain" />
                )}

                {media.length > 1 && (
                    <>
                        <button onClick={() => move(-1)} aria-label="Previous" className={`${arrow} left-2`}>‹</button>
                        <button onClick={() => move(1)} aria-label="Next" className={`${arrow} right-2`}>›</button>
                    </>
                )}
            </div>

            {media.length > 1 && (
                <div className="flex justify-center gap-2 mt-2">
                    {media.map((m, i) => (
                        <button key={m.url} onClick={() => setIndex(i)} aria-label={`Go to ${i + 1}`} className={i === index ? "w-2 h-2 rounded-full bg-navy" : "w-2 h-2 rounded-full bg-slate-300"} />
                    ))}
                </div>
            )}
        </div>
    );
}