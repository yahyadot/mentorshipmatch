"use client";
import { useState } from "react";

export default function TagInput({ saved }) {
    const [tags, setTags] = useState((saved || "").split(",").filter(Boolean));
    const [text, setText] = useState("");

    function handleChange(e) {
        const parts = e.target.value.split(",");
        const last = parts.pop(); // what's after the last comma
        const done = parts.map((t) => t.trim()).filter(Boolean);
        setTags([...tags, ...done]);
        setText(last);
    }

    function handleKeyDown(e) {
        if (e.key === "Enter") e.preventDefault(); // don't submit yet
        if (e.key === "Backspace" && text === "" && tags.length > 0) {
            e.preventDefault();
            setText(tags[tags.length - 1]); // put the last tag back to edit
            setTags(tags.slice(0, -1));
        }
    }

    return (
        <div className="flex flex-wrap gap-2 border border-slate-300 rounded p-2 font-normal">
            {tags.map((tag, i) => (
                <span key={i} className="border border-navy rounded-full px-3 py-1 text-sm">{tag}</span>
            ))}
            <input value={text} onChange={handleChange} onKeyDown={handleKeyDown} placeholder="Type, then a comma" className="flex-1 outline-none" />
            <input type="hidden" name="interests" value={[...tags, text.trim()].filter(Boolean).join(",")} />
        </div>
    );
}