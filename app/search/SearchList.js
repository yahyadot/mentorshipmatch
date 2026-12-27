"use client";
import { useState } from "react";
import Link from "next/link";

export default function SearchList({ people }) {
    const [text, setText] = useState("");
    const term = text.toLowerCase();

    const matches = people.filter((person) =>
        (person.full_name || "").toLowerCase().startsWith(term) ||
        (person.username || "").toLowerCase().startsWith(term)
    );

    return (
        <>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Name or username" className="w-full bg-white border border-slate-300 rounded p-2 mb-4" />

            {matches.map((person) => (
                <Link key={person.id} href={`/users/${person.id}`} className="block bg-white rounded-xl border border-slate-300 p-4 mb-3">
                    <h2 className="text-xl font-bold">{person.full_name}</h2>
                    <p className="text-slate-500">@{person.username} · {person.role}</p>
                </Link>
            ))}
            {matches.length === 0 && <p>No one found.</p>}
        </>
    );
}