import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";
import BannerPencil from "./BannerPencil";
import AvatarPencil from "./AvatarPencil";
import InfoPencil from "./InfoPencil";
import SchedulePencil from "./SchedulePencil";
import Link from "next/link";
import Reviews from "@/app/Reviews";
import CreatePost from "./CreatePost";
import Posts from "@/app/Posts";

export default async function Profile() {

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
        <main className="w-full flex-1 flex flex-col">
            <div className=" grid md:grid-cols-3 flex-1">

                <div className="md:col-span-2 relative" style={{ backgroundColor: profile.info_color }}>

                    <InfoPencil interests={profile.interests} goals={profile.goals} color={profile.info_color} about={profile.about} />

                    <div className="h-48 bg-cover bg-center" style={{
                        backgroundColor: profile.banner_color || "#1f3a6e",
                        backgroundImage: profile.banner_url && `url(${profile.banner_url})`,
                    }}>
                        <BannerPencil color={profile.banner_color} />
                    </div>
                    <div className="relative w-32 h-32 rounded-full bg-gold bg-cover bg-center -mt-16 ml-6"
                        style={{ backgroundImage: profile.avatar_url && `url(${profile.avatar_url})` }}>
                        <AvatarPencil />
                    </div>

                    <div className="px-6 mt-2">

                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-bold">{profile.full_name}</h1>
                            {profile.role === "mentor" && profile.approved && (
                                <span className="inline-block border border-gold rounded-full px-3 text-sm">Verified Mentor</span>
                            )}
                        </div>

                        <p className="text-slate-500">@{profile.username}</p>
                        <h2 className="font-bold">{profile.role}</h2>
                        <div className="mt-2">
                            <Link href="/requests" className="underline mr-4">Requests</Link>
                            <Link href="/messages" className="underline mr-4">Inbox</Link>
                            <Link href="/search" className="underline">Find People</Link>
                        </div>
                        <h2 className="text-xl font-bold mt-3">About Me</h2>
                        <p className="whitespace-pre-line">{profile.about || "None"}</p>
                        <h2 className="text-xl font-bold mt-3">Career Goals</h2>
                        <p className="whitespace-pre-line">{profile.goals || "None"}</p>
                        <h2 className="text-xl font-bold mt-3">Interests</h2>

                        <div className="flex flex-wrap gap-2 mt-2">
                            {profile.interests ? (
                                profile.interests.split(",").filter(Boolean).map((tag, i) => (
                                    <span key={i} className="bg-white rounded-full px-3 py-1 text-sm">{tag}</span>
                                ))
                            ) : (
                                <p>None</p>
                            )}
                        </div>



                        {profile.role === "mentor" && <Reviews mentorId={profile.id} />}
                        <div className="px-6 mt-3 flex justify-center"><CreatePost /></div>
                        <Posts className="flex justify-center" userId={profile.id} />
                    </div>

                </div>

                <div className="relative flex flex-col justify-center items-center p-6 bg-navy/5 border-l-4 border-gold gap-5 text-lg" style={{ backgroundColor: profile.schedule_color }}>
                    <h1 className="text-2xl font-bold mb-2">Schedule</h1>
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                        <p key={day}>{day} - {profile.schedule?.[day] || "Unavailable"}</p>
                    ))}
                    <p className="whitespace-pre-line text-center">Notes: {profile.schedule_notes || "None"}</p>
                    <SchedulePencil schedule={profile.schedule} color={profile.schedule_color} notes={profile.schedule_notes} />
                </div>

            </div>
        </main>
    );
}