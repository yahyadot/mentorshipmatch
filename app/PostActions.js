"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { sendMessage } from "@/app/users/[id]/actions";

const getSupabase = () => createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

export default function PostActions({ postId, userId, likes, likedByMe }) {
    const [liked, setLiked] = useState(likedByMe);
    const [count, setCount] = useState(likes);
    const [open, setOpen] = useState(false);
    const [people, setPeople] = useState(null);
    const [term, setTerm] = useState("");
    const [sent, setSent] = useState({});

    async function toggleLike() {
        const next = !liked;
        setLiked(next);
        setCount((c) => c + (next ? 1 : -1));
        const table = getSupabase().from("post_likes");
        const { error } = next
            ? await table.insert({ post_id: postId })
            : await table.delete().eq("post_id", postId).eq("user_id", userId);
        if (error) {
            setLiked(!next);
            setCount((c) => c + (next ? -1 : 1));
        }
    }

    async function openShare() {
        setOpen(true);
        setSent({});
        setTerm("");
        const { data } = await getSupabase().from("profiles")
            .select("id, full_name, username").neq("id", userId).order("full_name");
        setPeople(data || []);
    }

    async function send(id) {
        setSent((s) => ({ ...s, [id]: "Sending..." }));
        const problem = await sendMessage(id, `/posts/${postId}`);
        setSent((s) => ({ ...s, [id]: problem ? "Failed" : "Sent" }));
    }

    const found = (people || []).filter((p) =>
        `${p.full_name} ${p.username || ""}`.toLowerCase().includes(term.trim().toLowerCase()));

    return (
        <div className="flex gap-3">
            <button onClick={toggleLike} aria-pressed={liked} className={`rounded-full border px-4 py-1 ${liked ? "border-red-600 text-red-600" : "border-slate-300"}`}>
                {liked ? "♥" : "♡"} {count}
            </button>
            <button onClick={openShare} className="rounded-full border border-slate-300 px-4 py-1">Share</button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md max-h-[80vh] flex flex-col gap-3 bg-white text-navy rounded-2xl border-t-4 border-gold p-5">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold">Share post</h3>
                            <button onClick={() => setOpen(false)} aria-label="Close">✕</button>
                        </div>
                        <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search" className="border border-slate-300 rounded-full px-4 py-2" />
                        <div className="overflow-y-auto flex flex-col gap-2">
                            {people === null && <p>Loading...</p>}
                            {people !== null && found.length === 0 && <p>No results</p>}
                            {found.map((p) => (
                                <div key={p.id} className="flex justify-between items-center gap-2">
                                    <p>{p.full_name} <span className="text-slate-500">{p.username && `@${p.username}`}</span></p>
                                    <button onClick={() => send(p.id)} disabled={sent[p.id] === "Sending..." || sent[p.id] === "Sent"} className="rounded-full bg-navy text-white px-4 py-1">{sent[p.id] || "Send"}</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}