import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";
import BannerPencil from "./BannerPencil";
import AvatarPencil from "./AvatarPencil";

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

                <div className="md:col-span-2 relative">
                    <button className="absolute bg-red-600 top-52 right-4 text-white rounded-full px-4 py-2">Report</button>
                    <button className="absolute w-7 h-7 bottom-4 right-4 border border-black text-black">✎</button>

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
                        <p>Information</p>

                        <div className="flex gap-2 mt-2">
                            <span className="bg-white rounded-full px-3 py-1 text-sm">Engineering</span>
                            <span className="bg-white rounded-full px-3 py-1 text-sm">Calculus</span>
                            <span className="bg-white rounded-full px-3 py-1 text-sm">Physics</span>
                        </div>

                        <button className="bg-navy text-white rounded-full px-4 py-2 mt-2">Request Mentor</button>

                        <h2 className="text-2xl font-bold mt-6">Reviews</h2>
                        <p className="text-gold text-xl">☆☆☆☆☆</p>
                        <p>No reviews yet.</p>
                    </div>

                </div>

                <div className="relative flex flex-col justify-center items-center p-6 bg-navy/5 border-l-4 border-gold gap-5 text-lg">
                    <h1 className="text-2xl font-bold mb-2">Schedule</h1>
                    <p>Monday - 7AM - 9PM</p>
                    <p>Tuesday - 7AM - 12PM</p>
                    <p>Wednesday - 9AM - 10PM</p>
                    <p>Thursday - 11AM - 5PM</p>
                    <p>Friday - 3PM - 6PM</p>
                    <p>Saturday - Unavailable</p>
                    <p>Sunday - 5AM - 4PM</p>
                    <button className="absolute w-7 h-7 bottom-4 right-4 border border-black text-black">✎</button>
                </div>

            </div>
        </main>
    );
}