import Link from "next/link";
import { createClient } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import SearchBar from "./SearchBar";

export default async function Header() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    let profile = null;
    let people = [];
    let pages = [
        { label: "Home", href: "/" },
        { label: "Log in", href: "/login" },
        { label: "Sign up", href: "/register" },
    ];

    if (user) {
        const { data: me } = await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle();
        profile = me;

        const { data: others } = await supabase.from("profiles").select("id, full_name, username").neq("id", user.id);
        people = others || [];

        pages = [
            { label: "Home", href: "/" },
            { label: "My profile", href: "/profile" },
            { label: "Find people", href: "/search" },
            { label: "Inbox", href: "/messages" },
            { label: "Requests", href: "/requests" },
        ];
    }

    async function logOut() {
        "use server";
        const supabase = await createClient();
        await supabase.auth.signOut();
        revalidatePath("/", "layout");
        redirect("/login");
    }

    return (
        <header className="flex justify-between items-center gap-4 bg-navy text-white border-b-4 border-gold px-6 py-3">
            <Link className="text-xl font-bold" href="/">MentorshipMatch</Link>

            <SearchBar people={people} pages={pages} />

            {user ? (
                <details className="relative">
                    <summary className="list-none cursor-pointer font-bold flex items-center gap-2">
                        {profile?.full_name || "Account"}
                        <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="M4 7l6 6 6-6" />
                        </svg>
                    </summary>

                    <div className="absolute right-0 mt-2 w-44 z-40 flex flex-col gap-2 bg-white text-navy rounded-xl shadow-lg border border-slate-300 p-4">
                        <a href="/profile">My profile</a>
                        <a href="/search">Find people</a>
                        <a href="/messages">Inbox</a>
                        <a href="/requests">Requests</a>
                        <form action={logOut}>
                            <button className="text-red-600">Log out</button>
                        </form>
                    </div>
                </details>
            ) : (
                <nav className="flex gap-4">
                    <Link href="/register">Sign up</Link>
                    <Link href="/login">Log in</Link>
                </nav>
            )}
        </header>
    );
}