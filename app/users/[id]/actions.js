"use server";
import { createClient } from "@/lib/supabase";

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
    if (error) return error.message;
}