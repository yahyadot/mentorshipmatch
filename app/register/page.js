import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";

export default async function Register({ searchParams }) {
    const { message, name, email, role } = await searchParams;

    async function createAccount(formData) {
        "use server";
        const name = formData.get("fullname");
        const email = formData.get("email");
        const pass = formData.get("password");
        const role = formData.get("role");
        console.log(name, role, email);

        const back = "/register?name=" + encodeURIComponent(name) +
            "&email=" + encodeURIComponent(email) +
            "&role=" + encodeURIComponent(role) +
            "&message=";
            
        if (!name) {
            redirect(back + encodeURIComponent("Please enter your full name."));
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

    return (
        <main>
            <h1>Register Now!</h1>
            <p>Sign up to create your account.</p>
            {message && <p>{message}</p>}
            <form action={createAccount}>
                <input name="fullname" type="text" placeholder="Full Name" defaultValue={name} />
                <select key={role} name="role" defaultValue={role}>
                    <option value="">Choose a role</option>
                    <option value="student">Student</option>
                    <option value="mentor">Mentor</option>
                </select>
                <input name="email" type="email" placeholder="Email" defaultValue={email} />
                <input name="password" type="password" placeholder="Password" />
                <button type="submit">Create Account</button>
            </form>
        </main>
    )
}