"use server";
import { createClient } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function saveBannerColor(formData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return "Please log in again.";

    const changes = { banner_color: formData.get("color") };
    const image = formData.get("image");

    if (image.size > 0) {
        const path = `${user.id}/${Date.now()}`;
        const { error: uploadError } = await supabase.storage.from("banners").upload(path, image);
        if (uploadError) return uploadError.message;
        changes.banner_url = supabase.storage.from("banners").getPublicUrl(path).data.publicUrl;
    }

    const { error } = await supabase.from("profiles").update(changes).eq("id", user.id);
    if (error) return error.message;

    revalidatePath("/profile");
}

export async function saveAvatar(formData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return "Please log in again.";

    const image = formData.get("image");
    if (image.size === 0) return "Please choose a picture.";

    const path = `${user.id}/avatar-${Date.now()}`;
    const { error: uploadError } = await supabase.storage.from("banners").upload(path, image);
    if (uploadError) return uploadError.message;

    const url = supabase.storage.from("banners").getPublicUrl(path).data.publicUrl;
    const { error } = await supabase.from("profiles").update({ avatar_url: url }).eq("id", user.id);
    if (error) return error.message;

    revalidatePath("/profile");
}

export async function saveInfo(formData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return "Please log in again.";

    const { error } = await supabase
        .from("profiles")
        .update({
            interests: formData.get("interests"),
            goals: formData.get("goals"),
            info_color: formData.get("color"),
            about: formData.get("about"),
        })
        .eq("id", user.id);
    if (error) return error.message;

    revalidatePath("/profile");
}

export async function saveSchedule(formData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return "Please log in again.";

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const schedule = {};
    for (const day of days) schedule[day] = formData.get(day);

    const { error } = await supabase
        .from("profiles")
        .update({
            schedule,
            schedule_color: formData.get("color"),
            schedule_notes: formData.get("notes"),
        })
        .eq("id", user.id);
    if (error) return error.message;

    revalidatePath("/profile");
}