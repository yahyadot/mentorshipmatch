"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";

export default function CreatePost() {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [caption, setCaption] = useState("");
    const [files, setFiles] = useState([]);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState("");

    function close() {
        setOpen(false);
        setTitle("");
        setCaption("");
        setFiles([]);
        setMessage("");
    }

    function fail(note) {
        setMessage(note);
        setBusy(false);
    }

    async function share(e) {
        e.preventDefault();
        if (!title.trim()) return fail("Please add a title.");
        if (files.length > 10) return fail("You can add up to 10 files.");
        if (files.some((f) => f.size > 50 * 1024 * 1024)) return fail("Each file must be under 50 MB.");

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

        const { error } = await supabase.from("posts")
            .insert({ author_id: user.id, title: title.trim(), body: caption.trim(), media });
        if (error) return fail(error.message);

        setBusy(false);
        close();
        router.refresh();
    }

    const box = "border border-slate-300 rounded-lg p-2";

    return (
        <>
            <button onClick={() => setOpen(true)} className="bg-navy text-white rounded-full px-5 py-2 font-bold">Create post</button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <form onSubmit={share} className="w-full max-w-lg max-h-full overflow-y-auto flex flex-col gap-3 bg-white text-navy rounded-2xl border-t-4 border-gold p-6">
                        <h2 className="text-2xl font-bold text-center">Create post</h2>

                        <label className="font-bold">Title</label>
                        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder="Give your post a title" className={box} />

                        <label className="font-bold">Caption</label>
                        <textarea value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={2000} rows={4} placeholder="Write a caption" className={box} />

                        <label className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center cursor-pointer">
                            {files.length ? `${files.length} file(s) selected` : "Add photos or videos"}
                            <input type="file" multiple hidden accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm" onChange={(e) => setFiles(Array.from(e.target.files))} />
                        </label>

                        {message && <p className="text-red-600">{message}</p>}
                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={close} disabled={busy} className="rounded-full px-4 py-2 border border-slate-300">Cancel</button>
                            <button disabled={busy} className="rounded-full px-5 py-2 bg-navy text-white font-bold">{busy ? "Posting..." : "Post"}</button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}