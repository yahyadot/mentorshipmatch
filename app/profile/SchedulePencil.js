"use client";
import { useState } from "react";
import { saveSchedule } from "./actions";

export default function SchedulePencil({ schedule, color, notes }) {
    const [open, setOpen] = useState(false);

    async function save(formData) {
        const problem = await saveSchedule(formData);
        if (problem) alert(problem);
        else setOpen(false);
    }

    return (
        <>
            <button onClick={() => setOpen(true)} className="absolute w-7 h-7 bottom-4 right-4 border border-black text-black">✎</button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="relative bg-white rounded-2xl p-6 w-[36rem] max-w-[90vw] max-h-[90vh] overflow-y-auto">
                        <button onClick={() => setOpen(false)} className="absolute top-4 right-4 bg-red-600 text-white rounded-full border border-black w-8 h-8 flex items-center justify-center">X</button>
                        <h2 className="text-2xl font-bold mb-4">Edit Schedule</h2>

                        <form action={save}>
                            <div className="flex flex-col gap-3 mb-4">

                                {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                                    <label key={day} className="flex items-center justify-between gap-3 font-bold">
                                        {day}
                                        <input name={day} defaultValue={schedule?.[day] || ""} placeholder="3PM - 6PM" className="border border-slate-300 rounded p-2 font-normal" />
                                    </label>
                                ))}
                                <label className="flex flex-col gap-2 font-bold">
                                    Notes
                                    <textarea name="notes" rows={3} defaultValue={notes || ""} className="border border-slate-300 rounded p-2 font-normal" />
                                </label>

                                <label className="flex items-center justify-between rounded-lg border border-slate-300 p-3 font-bold">
                                    Box color
                                    <input type="color" name="color" defaultValue={color || "#e4e3dc"} className="w-16 h-10" />
                                </label>

                            </div>

                            <div className="flex justify-end gap-2">
                                <button onClick={() => setOpen(false)} className="border border-slate-300 rounded px-4 py-2" type="button">Cancel</button>
                                <button className="bg-navy text-white rounded px-4 py-2" type="submit">Save and Close</button>
                            </div>
                        </form>

                    </div>
                </div>
            )}
        </>
    );
}