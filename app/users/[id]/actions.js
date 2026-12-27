"use server";
import { createClient } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function getMessages(otherId) {
    const supabase = await createClient();
    const { data } = await supabase
        .from("messages")
        .select("*")
        .or(`sender_id.eq.${otherId},receiver_id.eq.${otherId}`)
        .order("id", { ascending: false })
        .limit(100);
    return (data || []).reverse();
}

export async function sendMessage(otherId, body) {
    const supabase = await createClient();
    const { error } = await supabase.from("messages").insert({ receiver_id: otherId, body });
    if (error) return "Message could not be sent."
}

export async function sendReport(otherId, reason) {
    const supabase = await createClient();
    const { error } = await supabase.from("reports").insert({ reported_id: otherId, reason });
    if (error) return error.message;
}

export async function setBlocked(otherId, block) {
    const supabase = await createClient();
    const { error } = block
        ? await supabase.from("blocks").insert({ blocked_id: otherId })
        : await supabase.from("blocks").delete().eq("blocked_id", otherId);
    if (error) return error.message;
    revalidatePath(`/users/${otherId}`);
}

export async function requestMentor(mentorId) {
    const supabase = await createClient();
    const { error } = await supabase.from("mentor_requests").insert({ mentor_id: mentorId });
    if (error) throw new Error(error.message);
    revalidatePath(`/users/${mentorId}`);
}

export async function answerRequest(requestId, status) {
    const supabase = await createClient();
    const { error } = await supabase.from("mentor_requests").update({ status }).eq("id", requestId);
    if (error) throw new Error(error.message);
    revalidatePath("/requests");
}