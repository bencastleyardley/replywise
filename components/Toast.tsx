// File: components/Toast.tsx
"use client";
import { useEffect, useState } from "react";


type Props = { message: string; onDone?: () => void; durationMs?: number; kind?: "success" | "error" };
export default function Toast({ message, onDone, durationMs = 2400, kind = "success" }: Props) {
const [show, setShow] = useState(true);
useEffect(() => {
const t = setTimeout(() => { setShow(false); onDone?.(); }, durationMs);
return () => clearTimeout(t);
}, [durationMs, onDone]);
if (!show) return null;
return (
<div className={`fixed left-1/2 top-6 -translate-x-1/2 z-50 rounded-xl px-4 py-2 shadow-lg text-sm text-white ${kind === "success" ? "bg-emerald-600" : "bg-red-600"}`}>
{message}
</div>
);
}