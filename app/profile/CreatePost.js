"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";

export default function CreatePost() {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [text, setText] = useState("");
    const [files, setFiles] = useState([]);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState("");

    function close() {
        setOpen(false);
        setText("");
        setFiles([]);
        setMessage("");
    }

    function fail(note) {
        setMessage(note);
        setBusy(false);
    }

    async function share() {
        if (!text.trim() && files.length === 0) return fail("Write something or add a photo or video.");
        if (files.length > 10) return fail("You can add up to 10 files.");
        if (files.some((file) => file.size > 50 * 1024 * 1024)) return fail("Each file must be under 50 MB.");

        setBusy(true);
        setMessage("");
        const supabase = createBrowserClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL,
            process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
        );
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return fail("Please log in again.");


        const media = [];
        for (const file of files) {
            const path = `${user.id}/${crypto.randomUUID()}`;
            const { error } = await supabase.storage.from("posts").upload(path, file);
            if (error) return fail(error.message);
            const { data } = supabase.storage.from("posts").getPublicUrl(path);
            media.push({ url: data.publicUrl, type: file.type });
        }

        const { error } = await supabase.from("posts").insert({ author_id: user.id, body: text.trim(), media });
        if (error) return fail(error.message);

        setBusy(false);
        close();
        router.refresh();
    }

    return (
        <>
            <button onClick={() => setOpen(true)} className="bg-navy text-white rounded-full px-5 py-2 font-bold">Create post</button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md flex flex-col gap-3 bg-white text-navy rounded-xl border-t-4 border-gold p-5">
                        <h2 className="text-2xl font-bold">Create post</h2>
                        <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} rows={4} placeholder="What's on your mind?" className="border border-slate-300 rounded p-2" />
                        <input type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm" onChange={(e) => setFiles(Array.from(e.target.files))} />
                        {message && <p className="text-red-600">{message}</p>}
                        <div className="flex justify-end gap-2">
                            <button onClick={close} disabled={busy} className="rounded-full px-4 py-2 border border-slate-300">Cancel</button>
                            <button onClick={share} disabled={busy} className="rounded-full px-4 py-2 bg-navy text-white font-bold">{busy ? "Posting..." : "Post"}</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}