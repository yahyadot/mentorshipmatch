import { createClient } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

export default async function Reviews({ mentorId }) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const { data } = await supabase.from("reviews")
        .select("*, student:profiles!student_id(full_name)")
        .eq("mentor_id", mentorId)
        .order("id", { ascending: false });
    const reviews = data || [];

    const { data: accepted } = await supabase.from("mentor_requests").select("id")
        .eq("student_id", user.id).eq("mentor_id", mentorId).eq("status", "accepted").maybeSingle();
    const canReview = accepted && !reviews.some((r) => r.student_id === user.id);

    const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    async function addReview(formData) {
        "use server";
        const supabase = await createClient();
        const { error } = await supabase.from("reviews").insert({
            mentor_id: mentorId,
            rating: Number(formData.get("rating")),
            body: formData.get("body"),
        });
        if (error) throw new Error(error.message);
        revalidatePath(`/users/${mentorId}`);
    }

    return (
        <div className="mt-6 max-w-xl">
            <h2 className="text-2xl font-bold">Reviews</h2>
            {reviews.length > 0
                ? <p className="text-gold text-xl">{stars(Math.round(average))} {average.toFixed(1)}</p>
                : <p>No reviews yet.</p>}

            {canReview && (
                <form action={addReview} className="flex flex-col gap-2 my-3">
                    <select name="rating" defaultValue="5" className="bg-white border border-slate-300 rounded p-2">
                        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
                    </select>
                    <textarea name="body" required maxLength={1000} placeholder="How did this mentor help?" className="bg-white border border-slate-300 rounded p-2" />
                    <button className="bg-navy text-white rounded-full px-4 py-2">Post review</button>
                </form>
            )}

            {reviews.map((r) => (
                <div key={r.id} className="bg-white rounded-xl border border-slate-300 p-3 mt-2">
                    <p className="font-bold">{r.student?.full_name} <span className="text-gold">{stars(r.rating)}</span></p>
                    <p>{r.body}</p>
                </div>
            ))}
        </div>
    );
}