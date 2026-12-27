import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";
import SearchList from "./SearchList";

export default async function Search() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: people } = await supabase
        .from("profiles")
        .select("id, full_name, username, role")
        .neq("id", user.id)
        .order("full_name");

    return (
        <main className="p-8 max-w-2xl mx-auto w-full">
            <h1 className="text-3xl font-bold mb-4">Find People</h1>
            <SearchList people={people || []} />
        </main>
    );
}