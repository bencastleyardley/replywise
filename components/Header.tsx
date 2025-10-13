export default function Header() {
return (
<header className="w-full">
<div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
<a href="/" className="font-semibold">Replywise</a>
<nav className="hidden md:flex items-center gap-6 text-sm text-neutral-600">
<a href="/#how" className="hover:text-neutral-900">How it works</a>
<a href="/pricing" className="hover:text-neutral-900">Pricing</a>
<a href="/faq" className="hover:text-neutral-900">FAQ</a>
<a href="/start" className="rounded-lg bg-neutral-900 text-white px-4 py-2">Start free</a>
</nav>
</div>
</header>
);
}