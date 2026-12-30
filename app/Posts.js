import { createClient } from "@/lib/supabase";
import PostCard from "./PostCard";

export default async function Posts({ userId }) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const { data: posts, error } = await supabase.from("posts")
        .select("*, profiles!posts_author_id_fkey(full_name, avatar_url), post_likes(user_id)")
        .eq("author_id", userId)
        .order("created_at", { ascending: false });

    return (
        <div className="mt-6 w-full max-w-xl mx-auto flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-center">Posts</h2>
            {error && <p className="text-red-600">{error.message}</p>}
            {posts?.length === 0 && <p className="text-center">No posts yet.</p>}
            {posts?.map((post) => <PostCard key={post.id} post={post} userId={user.id} />)}
        </div>
    );
}