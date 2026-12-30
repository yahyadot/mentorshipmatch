import { createClient } from "@/lib/supabase";
import { redirect, notFound } from "next/navigation";
import PostCard from "@/app/PostCard";

export default async function SharedPost({ params }) {
    const { id } = await params;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: post } = await supabase.from("posts")
        .select("*, profiles!posts_author_id_fkey(full_name, avatar_url), post_likes(user_id)")
        .eq("id", id)
        .maybeSingle();
    if (!post) notFound();

    return (
        <main className="w-full max-w-xl mx-auto p-6">
            <PostCard post={post} userId={user.id} />
        </main>
    );
}