import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";
import { createClient as createAdminClient } from "@supabase/supabase-js";

export default async function Login({ searchParams }) {
    const { message } = await searchParams;

    async function LogIn(formData) {
        "use server";
        let logEmail = formData.get("email");
        const logPassword = formData.get("password");
        const supabase = await createClient();

        if (!logEmail.includes("@")) {
            const admin = createAdminClient(
                process.env.NEXT_PUBLIC_SUPABASE_URL,
                process.env.SUPABASE_SECRET_KEY
            );

            const { data: profile } = await admin
                .from("profiles")
                .select("id")
                .eq("username", logEmail.toLowerCase())
                .maybeSingle();

            if (profile) {
                const { data } = await admin.auth.admin.getUserById(profile.id);
                logEmail = data.user.email;
            }
        }

        const { error } = await supabase.auth.signInWithPassword({
            email: logEmail,
            password: logPassword,
        });

        console.log(logEmail);

        if (error) {
            redirect("/login?message=" + encodeURIComponent("Wrong login or password."));
        }
        else {
            redirect("/login?message=" + encodeURIComponent("Login success!"));
        }
    }

    let messageColor;

    if (message === "Login success!") {
        messageColor = "text-center mb-3 text-green-700";
    }
    else {
        messageColor = "text-center mb-3 text-red-600";
    }

    return (
        <main className="p-8 max-w-md mx-auto w-full my-8 bg-white rounded-xl border-t-4 border-gold">
            <h1 className="text-3xl font-bold mb-2 text-center">Log in</h1>
            <p className="text-center mb-4">Please use the credentials you created during registration to sign in.</p>
            {message && <p className={messageColor}>{message}</p>}
            <form action={LogIn} className="flex flex-col gap-3">
                <input name="email" type="text" placeholder="Email or Username" className="border border-slate-300 rounded p-2" />
                <input name="password" type="password" placeholder="Password" className="border border-slate-300 rounded p-2" />
                <button type="submit" className="bg-navy text-white rounded p-2 font-bold">Log in</button>
            </form>
        </main>
    );
}