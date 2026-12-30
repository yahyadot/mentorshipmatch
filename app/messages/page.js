import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Inbox() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: messages } = await supabase
        .from("messages")
        .select("*")
        .order("id", { ascending: false });

    const latest = new Map();
    for (const m of messages || []) {
        const otherId = m.sender_id === user.id ? m.receiver_id : m.sender_id;
        if (!latest.has(otherId)) latest.set(otherId, m);
    }

    const { data: people } = await supabase
        .from("profiles")
        .select("id, full_name")
        .in("id", [...latest.keys()]);

    return (
        <main className="p-8 max-w-2xl mx-auto w-full">
            <h1 className="text-3xl font-bold mb-4">Inbox</h1>

            {[...latest].map(([otherId, m]) => (
                <Link key={otherId} href={`/users/${otherId}?chat=1`} className="block bg-white rounded-xl border border-slate-300 p-4 mb-3">
                    <h2 className="font-bold">{people?.find((p) => p.id === otherId)?.full_name}</h2>
                    <p className="text-slate-500 truncate">{m.sender_id === user.id && "You: "}{m.body.startsWith("/posts/") ? "Shared a post" : m.body}</p>
                </Link>
            ))}
            {latest.size === 0 && <p>No messages yet.</p>}
        </main>
    );
}