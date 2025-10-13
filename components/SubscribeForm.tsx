// components/SubscribeForm.tsx
"use client";

import { useState } from "react";
import Toast from "./Toast";

type ToastKind = "success" | "error";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; kind?: ToastKind } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setToast(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, name, company, hp: "" }), // hp = honeypot
      });

      const json: unknown = await res.json();
      const ok = typeof json === "object" && json !== null && "ok" in (json as Record<string, unknown>) && (json as { ok?: unknown }).ok === true;

      if (!res.ok || !ok) {
        const errText =
          typeof json === "object" && json !== null && "error" in (json as Record<string, unknown>)
            ? String((json as { error?: unknown }).error)
            : "Request failed";
        throw new Error(errText);
      }

      setToast({ msg: "Thanks! We’ll reach out soon.", kind: "success" });
      setEmail("");
      setName("");
      setCompany("");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setToast({ msg: message, kind: "error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {toast && <Toast message={toast.msg} kind={toast.kind} onDone={() => setToast(null)} />}

      <form onSubmit={onSubmit} className="mx-auto grid gap-3 w-full max-w-lg">
        {/* Honeypot field (should stay empty) */}
        <input type="text" name="hp" autoComplete="off" tabIndex={-1} className="hidden" aria-hidden="true" />

        <div>
          <label className="block text-sm text-neutral-700">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@business.com"
            className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-neutral-700">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>
          <div>
            <label className="block text-sm text-neutral-700">Company</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Salon"
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="mt-2 rounded-xl bg-neutral-900 text-white px-4 py-2 disabled:opacity-60">
          {loading ? "Submitting…" : "Get my 10 free replies"}
        </button>

        <p className="text-xs text-neutral-500">No spam. We’ll only contact you about your setup.</p>
      </form>
    </>
  );
}
