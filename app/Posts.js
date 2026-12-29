import { createClient } from "@/lib/supabase";
import PostCarousel from "./PostCarousel";

export default async function Posts({ userId }) {
    const supabase = await createClient();
    const { data: posts } = await supabase.from("posts").select("*")
        .eq("author_id", userId).order("created_at", { ascending: false });

    return (
        <div className="mt-6 max-w-xl flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Posts</h2>
            {!posts?.length && <p>No posts yet.</p>}
            {posts?.map((post) => (
                <article key={post.id} className="bg-white rounded-xl border border-slate-300 p-4 flex flex-col gap-3">
                    <p className="text-sm text-slate-500">{new Date(post.created_at).toLocaleDateString("en-US", { timeZone: "America/Chicago" })}</p>
                    {post.body && <p className="whitespace-pre-wrap">{post.body}</p>}
                    <PostCarousel media={post.media} />
                </article>
            ))}
        </div>
    );
}