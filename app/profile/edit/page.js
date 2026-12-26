import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";

export default async function EditProfile() {

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    return (
        <main className="p-8 max-w-md mx-auto w-full my-8 bg-white rounded-xl border-t-4 border-gold">
            <h1 className="text-3xl font-bold mb-4 text-center">Edit profile</h1>

            <form className="flex flex-col gap-3">
                <input name="interests" type="text" placeholder="Academic interests" defaultValue={profile.interests} className="border border-slate-300 rounded p-2" />
                <textarea name="goals" placeholder="Career goals" defaultValue={profile.goals} className="border border-slate-300 rounded p-2" />
                <button type="submit" className="bg-navy text-white rounded p-2 font-bold">Save</button>
            </form>
        </main>
    );
}