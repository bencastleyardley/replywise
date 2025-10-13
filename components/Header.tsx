"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="font-semibold">Replywise</Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-600">
          <Link href="/#how" className="hover:text-neutral-900">How it works</Link>
          <Link href="/pricing" className="hover:text-neutral-900">Pricing</Link>
          <Link href="/faq" className="hover:text-neutral-900">FAQ</Link>
          <Link href="/start" className="rounded-lg bg-neutral-900 text-white px-4 py-2">Start free</Link>
        </nav>
      </div>
    </header>
  );
}
