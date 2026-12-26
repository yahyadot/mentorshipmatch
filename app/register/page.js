import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";

export default async function Register({ searchParams }) {
    const { message, name, username, email, role } = await searchParams;

    async function createAccount(formData) {
        "use server";
        const name = formData.get("fullname");
        const email = formData.get("email");
        const pass = formData.get("password");
        const role = formData.get("role");
        const username = formData.get("username").toLowerCase();
        console.log(name, role, email);

        const back = "/register?name=" + encodeURIComponent(name) +
            "&username=" + encodeURIComponent(username) +
            "&email=" + encodeURIComponent(email) +
            "&role=" + encodeURIComponent(role) +
            "&message=";

        if (!name) {
            redirect(back + encodeURIComponent("Please enter your full name."));
        }
        else if (!username) {
            redirect(back + encodeURIComponent("Please enter a username."));
        }
        else if (!/^[a-z0-9_]{3,20}$/.test(username)) {
            redirect(back + encodeURIComponent("Username must be 3-20 characters long and contain only lowercase letters, numbers, or underscores."));
        }
        else if (!role) {
            redirect(back + encodeURIComponent("Please choose student or mentor."));
        }
        else if (!email) {
            redirect(back + encodeURIComponent("Please enter your email."));
        }
        else if (!pass) {
            redirect(back + encodeURIComponent("Please enter a password."));
        }
        else if (pass.length < 8) {
            redirect(back + encodeURIComponent("Password must be at least 8 characters."));
        }
        else {
            const supabase = await createClient();

            const { data: taken } = await supabase.rpc("username_taken", { name: username });

            if (taken) {
                redirect(back + encodeURIComponent("Username is taken."));
            }

            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: pass,
            });

            if (error) {
                redirect(back + encodeURIComponent(error.message));
            }
            else {

                const { error: profileError } = await supabase.from("profiles").insert({
                    id: data.user.id,
                    full_name: name,
                    username: username,
                    role: role,
                });

                if (profileError) {
                    redirect(back + encodeURIComponent(profileError.message));
                }
                else {
                    redirect("/register?message=" + encodeURIComponent("Account created!"));
                }
            }

        }
    }

    let messageColor;

    if (message === "Account created!") {
        messageColor = "text-center mb-3 text-green-700";
    }
    else {
        messageColor = "text-center mb-3 text-red-600";
    }

    return (
        <main className="p-8 max-w-md mx-auto w-full my-8 bg-white rounded-xl border-t-4 border-gold">
            <h1 className="text-3xl font-bold mb-2 text-center">Register Now!</h1>
            <p className="text-center mb-4">Sign up to create your account.</p>
            {message && <p className={messageColor}>{message}</p>}
            <form action={createAccount} className="flex flex-col gap-3">
                <input name="fullname" type="text" placeholder="Full Name" defaultValue={name} className="border border-slate-300 rounded p-2" />
                <input name="username" type="text" placeholder="Username" defaultValue={username} className="border border-slate-300 rounded p-2" />
                <select key={role} name="role" defaultValue={role} className="border border-slate-300 rounded p-2 bg-white">
                    <option value="">Choose a role</option>
                    <option value="student">Student</option>
                    <option value="mentor">Mentor</option>
                </select>
                <input name="email" type="email" placeholder="Email" defaultValue={email} className="border border-slate-300 rounded p-2" />
                <input name="password" type="password" placeholder="Password" className="border border-slate-300 rounded p-2" />
                <button type="submit" className="bg-navy text-white rounded p-2 font-bold">Create Account</button>
            </form>
        </main>
    )
}