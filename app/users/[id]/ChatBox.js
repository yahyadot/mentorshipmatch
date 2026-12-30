"use client";
import { useState, useEffect, useRef } from "react";
import { getMessages, sendMessage } from "./actions";

export default function ChatBox({ otherId, name, avatar, startOpen}) {
    const [open, setOpen] = useState(startOpen);
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const list = useRef(null);

    useEffect(() => {
        if (!open) return;
        const load = async () => setMessages(await getMessages(otherId));
        load();
        const timer = setInterval(load, 3000);
        return () => clearInterval(timer);
    }, [open, otherId]);

    useEffect(() => {
        if (list.current) list.current.scrollTop = list.current.scrollHeight;
    }, [messages.length, open]);

    async function send(e) {
        e.preventDefault();
        if (!text.trim()) return;
        const problem = await sendMessage(otherId, text.trim());
        if (problem) return alert(problem);
        setText("");
        setMessages(await getMessages(otherId));
    }

    return (
        <>
            <button onClick={() => setOpen(true)} className="border border-navy rounded-full px-4 py-2">Message</button>

            {open && (
                <div className="fixed bottom-4 right-4 z-50 w-80 bg-white rounded-2xl shadow-xl border border-slate-300 overflow-hidden">
                    <div className="flex items-center gap-2 bg-navy text-white p-3">
                        <div className="w-8 h-8 rounded-full bg-gold bg-cover bg-center" style={{ backgroundImage: avatar && `url(${avatar})` }}></div>
                        <p className="flex-1 font-bold">{name}</p>
                        <button onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
                    </div>

                    <div ref={list} className="h-72 overflow-y-auto p-3 flex flex-col gap-2">
                        {messages.map((m) => (
                            <p key={m.id} className={`max-w-[75%] break-words rounded-2xl px-3 py-2 text-sm ${m.sender_id === otherId ? "self-start bg-slate-100" : "self-end bg-navy text-white"}`}>{m.body.startsWith("/posts/") ? <a href={m.body} className="underline">View shared post</a> : m.body}</p>
                        ))}
                    </div>

                    <form onSubmit={send} className="flex gap-2 border-t border-slate-200 p-2">
                        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Type and press Enter" className="flex-1 outline-none px-2" />
                        <button className="font-bold">Send</button>
                    </form>
                </div>
            )}
        </>
    );
}