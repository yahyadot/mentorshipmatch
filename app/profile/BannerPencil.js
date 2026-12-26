"use client";
import { useState } from "react";
import { saveBannerColor } from "./actions";

export default function BannerPencil({ color }) {
    const [open, setOpen] = useState(false);

    async function save(formData) {
    if (formData.get("image").size > 900000) return alert("Pick an image under 900 KB.");
    const problem = await saveBannerColor(formData);
    if (problem) alert(problem);
    else setOpen(false);
}

    return (
        <>
            <button onClick={() => setOpen(true)} className="absolute w-7 h-7 top-4 left-4 border border-white text-white">✎</button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="relative bg-white rounded-2xl p-6 w-96">
                        <button onClick={() => setOpen(false)} className="absolute top-4 right-4 bg-red-600 text-white rounded-full border border-black w-8 h-8 flex items-center justify-center">X</button>
                        <h2 className="text-2xl font-bold mb-4">Edit Banner</h2>

                        <form action={save}>
                            <div className="flex flex-col gap-3 mb-4">
                                <label className="flex items-center justify-between gap-3 cursor-pointer rounded-lg border border-slate-300 p-3 font-bold">
                                    Banner Color
                                    <input className="w-16 h-10 cursor-pointer" type="color" name="color" defaultValue={color || "#1f3a6e"} />
                                </label>

                                <label className="flex items-center justify-between gap-3 cursor-pointer rounded-lg border border-slate-300 p-3 font-bold">
                                    Banner Image
                                    <input name="image" className="text-sm font-normal file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2 file:text-white" type="file" accept="image/*" />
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