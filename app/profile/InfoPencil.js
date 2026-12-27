"use client";
import { useState } from "react";
import { saveInfo } from "./actions";
import TagInput from "./TagInput";

export default function InfoPencil({ interests, goals, color, about }) {
    const [open, setOpen] = useState(false);

    async function save(formData) {
        const problem = await saveInfo(formData);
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
                        <h2 className="text-2xl font-bold mb-4">Edit Info</h2>

                        <form action={save}>
                            <div className="flex flex-col gap-3 mb-4">

                                <label className="flex flex-col gap-3 cursor-pointer rounded-lg border border-slate-300 p-3 font-bold">
                                    About Me
                                    <textarea rows={4} name="about" className="border border-slate-300 rounded p-2 font-normal" defaultValue={about || ""} />
                                </label>

                                <div className="flex flex-col gap-3 cursor-pointer rounded-lg border border-slate-300 p-3 font-bold">
                                    Interests
                                    <TagInput saved={interests} />
                                </div>

                                <label className="flex flex-col gap-3 cursor-pointer rounded-lg border border-slate-300 p-3 font-bold">
                                    Goals
                                    <textarea rows={6} name="goals" className="border border-slate-300 rounded p-2" defaultValue={goals || ""} />
                                </label>

                                <label className="flex items-center justify-between rounded-lg border border-slate-300 p-3 font-bold">
                                    Box color
                                    <input type="color" name="color" defaultValue={color || "#f0ede1"} className="w-16 h-10" />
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