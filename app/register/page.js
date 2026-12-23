import { createClient } from "@/lib/supabase";

export default function Register() {

    async function createAccount(formData) {
        "use server";
        const name = formData.get("fullname");
        const email = formData.get("email");
        const pass = formData.get("password");
        const role = formData.get("role");
        console.log(name, role, email);

        if (!name || !email || !pass || !role) {
            console.log("One or more fields are missing!");
        }
        else if (pass.length < 8) {
            console.log("Password must be at least 8 characters!");
        }
        else {
            const supabase = await createClient();

            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: pass,
            });

            if (error) {
                console.log(error.message);
            }
            else {
                
                const {error: profileError} = await supabase.from("profiles").insert({
                    id: data.user.id,
                    full_name: name,
                    role: role,
                });

                if (profileError) {
                    console.log("Profile error has occured. Error is: " + profileError.message);
                }
                else {
                    console.log("Account created!");
                }
            }
            
        }
    }

    return (
        <main>
            <h1>Register Now!</h1>
            <p>Sign up to create your account.</p>

            <form action={createAccount}>
                <input name="fullname" type="text" placeholder="Full Name" />
                <select name="role">
                    <option value="">Choose a role</option>
                    <option value="student">Student</option>
                    <option value="mentor">Mentor</option>
                </select>
                <input name="email" type="email" placeholder="Email" />
                <input name="password" type="password" placeholder="Password" />
                <button type="submit">Create Account</button>
            </form>
        </main>
    )
}