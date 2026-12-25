import { createClient } from "@/lib/supabase";

export default function Login() {

    async function LogIn(formData) {
        "use server";
        const logEmail = formData.get("email");
        const logPassword = formData.get("password");
        const supabase = await createClient();

        const { error } = await supabase.auth.signInWithPassword({
            email: logEmail,
            password: logPassword,
        });

        console.log(logEmail);

        if (error) {
            console.log(error.message);
        }
        else {
            console.log("Login success")
        }
    }

    return (
        <main>
            <h1>Log in</h1>
            <p>Use your information from the sign up to log in</p>

            <form action={LogIn}>
                <input name="email" type="email" placeholder="Email" />
                <input name="password" type="password" placeholder="Password" />
                <button type="submit">Log in</button>
            </form>
        </main>
    );
}