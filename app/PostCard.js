import PostCarousel from "./PostCarousel";
import PostActions from "./PostActions";

export default function PostCard({ post, userId }) {
    const author = post.profiles;
    const date = new Date(post.created_at).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "America/Chicago" });

    return (
        <article className="bg-white text-navy rounded-xl border border-slate-300 p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold bg-cover bg-center" style={{ backgroundImage: author?.avatar_url && `url(${author.avatar_url})` }}></div>
                <div>
                    <p className="font-bold">{author?.full_name}</p>
                    <p className="text-sm text-slate-500">{date}</p>
                </div>
            </div>
            {post.title && <h3 className="text-xl font-bold">{post.title}</h3>}
            <PostCarousel media={post.media} />
            {post.body && <p className="whitespace-pre-wrap">{post.body}</p>}
            <PostActions
                postId={post.id}
                userId={userId}
                likes={post.post_likes.length}
                likedByMe={post.post_likes.some((l) => l.user_id === userId)}
            />
        </article>
    );
}