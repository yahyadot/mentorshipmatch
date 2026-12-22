import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default async function SignUp({ searchParams }) {
  const { error, done } = await searchParams;

  async function signUp(formData) {
    "use server";
    const supabase = await createClient();

    // 1. Create the login
    const { data, error } = await supabase.auth.signUp({
      email: formData.get("email"),
      password: formData.get("password"),
    });
    if (error) redirect(`/signup?error=${encodeURIComponent(error.message)}`);

    // 2. Save their profile
    const { error: profileError } = await supabase.from("profiles").insert({
      id: data.user.id,
      full_name: formData.get("full_name"),
      role: formData.get("role"),
      interests: formData.get("interests"),
      goals: formData.get("goals"),
    });
    if (profileError)
      redirect(`/signup?error=${encodeURIComponent(profileError.message)}`);

    redirect("/signup?done=1");
  }

  const box = "border rounded p-2 bg-background";

  return (
    <main className="p-8 max-w-md">
      <h1 className="text-3xl font-bold mb-4">Sign up</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      {done && <p className="text-green-600 mb-4">Account created!</p>}
      <form action={signUp} className="flex flex-col gap-3">
        <input name="full_name" placeholder="Full name" required className={box} />
        <input name="email" type="email" placeholder="Email" required className={box} />
        <input name="password" type="password" placeholder="Password (8+ characters)" minLength={8} required className={box} />
        <select name="role" className={box}>
          <option value="student">Student</option>
          <option value="mentor">Mentor</option>
        </select>
        <input name="interests" placeholder="Academic interests" className={box} />
        <textarea name="goals" placeholder="Career goals" className={box} />
        <button className="border rounded p-2 font-bold">Create account</button>
      </form>
    </main>
  );
}