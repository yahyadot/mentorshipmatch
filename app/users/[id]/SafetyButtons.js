"use client";
import { sendReport, setBlocked } from "./actions";

export default function SafetyButtons({ otherId, blocked }) {
    async function report() {
        const reason = prompt("Why are you reporting this person?");
        if (!reason?.trim()) return;
        const problem = await sendReport(otherId, reason.trim().slice(0, 1000));
        alert(problem || "Report sent.");
    }

    async function toggleBlock() {
        if (!blocked && !confirm("Block this person?")) return;
        const problem = await setBlocked(otherId, !blocked);
        if (problem) alert(problem);
    }

    return (
        <div className="absolute top-52 right-4 flex gap-2">
            <button onClick={toggleBlock} className="border border-navy bg-white rounded-full px-4 py-2">{blocked ? "Unblock" : "Block"}</button>
            <button onClick={report} className="bg-red-600 text-white rounded-full px-4 py-2">Report</button>
        </div>
    );
}