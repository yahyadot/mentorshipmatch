"use client";
import { useState } from "react";

export default function SearchBar({ people, pages }) {
    const [text, setText] = useState("");
    const term = text.trim().toLowerCase();

    const results = [
        ...pages,
        ...people.map((p) => ({
            label: `${p.full_name} (@${p.username || "no username"})`,
            href: `/users/${p.id}`,
        })),
    ].filter((item) => item.label.toLowerCase().includes(term));

    return (
        <div className="relative flex-1 max-w-md">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search" className="w-full rounded-full bg-white text-navy px-4 py-2 outline-none" />

            {term && (
                <div className="absolute left-0 right-0 mt-2 max-h-72 overflow-y-auto z-40 bg-white text-navy rounded-xl shadow-lg border border-slate-300">
                    {results.map((item) => (
                        <a key={item.href} href={item.href} className="block px-4 py-2 hover:bg-navy/5">{item.label}</a>
                    ))}
                    {results.length === 0 && <p className="px-4 py-2">No results</p>}
                </div>
            )}
        </div>
    );
}