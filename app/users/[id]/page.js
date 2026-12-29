import { createClient } from "@/lib/supabase";
import { redirect, notFound } from "next/navigation";
import ChatBox from "./ChatBox";
import SafetyButtons from "./SafetyButtons";
import { requestMentor } from "./actions";
import Reviews from "@/app/Reviews";
import Posts from "@/app/Posts";

export default async function UserProfile({ params, searchParams }) {
    const { chat } = await searchParams;
    const { id } = await params;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect("/login");
    if (id === user.id) redirect("/profile");

    const { data: profile } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
    if (!profile) notFound();
    const { data: block } = await supabase.from("blocks").select("blocked_id").eq("blocked_id", id).maybeSingle();
    const { data: request } = await supabase.from("mentor_requests").select("status")
        .eq("student_id", user.id).eq("mentor_id", id).maybeSingle();

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    return (
        <main className="w-full flex-1 grid md:grid-cols-3">
            <div className="md:col-span-2 relative" style={{ backgroundColor: profile.info_color }}>
                <SafetyButtons otherId={profile.id} blocked={!!block} />

                <div className="h-48 bg-cover bg-center" style={{
                    backgroundColor: profile.banner_color || "#1f3a6e",
                    backgroundImage: profile.banner_url && `url(${profile.banner_Reurl})`,
                }}></div>
                <div className="relative w-32 h-32 rounded-full bg-gold bg-cover bg-center -mt-16 ml-6"
                    style={{ backgroundImage: profile.avatar_url && `url(${profile.avatar_url})` }}></div>

                <div className="px-6 mt-2 pb-6">
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold">{profile.full_name}</h1>
                        {profile.role === "mentor" && profile.approved && (
                            <span className="border border-gold rounded-full px-3 text-sm">Verified Mentor</span>
                        )}
                    </div>
                    <p className="text-slate-500">@{profile.username}</p>
                    <h2 className="font-bold">{profile.role}</h2>

                    <h2 className="text-xl font-bold mt-3">About Me</h2>
                    <p className="whitespace-pre-line">{profile.about || "None"}</p>
                    <h2 className="text-xl font-bold mt-3">Career Goals</h2>
                    <p className="whitespace-pre-line">{profile.goals || "None"}</p>
                    <h2 className="text-xl font-bold mt-3">Interests</h2>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {profile.interests
                            ? profile.interests.split(",").filter(Boolean).map((tag, i) => (
                                <span key={i} className="bg-white rounded-full px-3 py-1 text-sm">{tag}</span>
                            ))
                            : <p>None</p>}
                    </div>

                    <div className="flex gap-2 mt-3">
                        {profile.role === "mentor" && profile.approved && (
                            request ? (
                                <p className="px-4 py-2 font-bold">Request {request.status}</p>
                            ) : (
                                <form action={requestMentor.bind(null, profile.id)}>
                                    <button className="bg-navy text-white rounded-full px-4 py-2">Request Mentor</button>
                                </form>
                            )
                        )}
                        <ChatBox otherId={profile.id} name={profile.full_name} avatar={profile.avatar_url} startOpen={chat === "1"} />
                    </div>

                    {profile.role === "mentor" && <Reviews mentorId={profile.id} />}
                    <Posts userId={profile.id} />
                </div>
            </div>

            <div className="flex flex-col justify-center items-center p-6 bg-navy/5 border-l-4 border-gold gap-5 text-lg" style={{ backgroundColor: profile.schedule_color }}>
                <h2 className="text-2xl font-bold">Schedule</h2>
                {days.map((day) => (
                    <p key={day}>{day} - {profile.schedule?.[day] || "Unavailable"}</p>
                ))}
                <p className="whitespace-pre-line text-center">Notes: {profile.schedule_notes || "None"}</p>
            </div>
        </main>
    );
}