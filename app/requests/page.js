import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";
import Link from "next/link";
import { answerRequest } from "../users/[id]/actions";

export default async function Requests() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: requests } = await supabase
        .from("mentor_requests")
        .select("*, student:profiles!student_id(id, full_name), mentor:profiles!mentor_id(id, full_name)")
        .order("id", { ascending: false });

    return (
        <main className="p-8 max-w-2xl mx-auto w-full">
            <h1 className="text-3xl font-bold mb-4">Requests</h1>

            {requests?.map((r) => {
                const incoming = r.mentor_id === user.id;
                const other = incoming ? r.student : r.mentor;
                return (
                    <div key={r.id} className="bg-white rounded-xl border border-slate-300 p-4 mb-3">
                        <Link href={`/users/${other.id}`} className="font-bold underline">{other.full_name}</Link>
                        <p>{incoming ? "Wants you as a mentor" : "You asked to be mentored"}: {r.status}</p>

                        {incoming && r.status === "pending" && (
                            <div className="flex gap-2 mt-2">
                                <form action={answerRequest.bind(null, r.id, "accepted")}>
                                    <button className="bg-navy text-white rounded-full px-4 py-1">Accept</button>
                                </form>
                                <form action={answerRequest.bind(null, r.id, "declined")}>
                                    <button className="border border-navy rounded-full px-4 py-1">Decline</button>
                                </form>
                            </div>
                        )}
                    </div>
                );
            })}
            {requests?.length === 0 && <p>No requests yet.</p>}
        </main>
    );
}