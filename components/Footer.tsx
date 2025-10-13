export default function Footer() {
return (
<footer className="mt-20 border-t border-neutral-200">
<div className="max-w-6xl mx-auto px-4 py-10 text-sm text-neutral-600 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
<p>© {new Date().getFullYear()} Replywise. All rights reserved.</p>
<div className="flex items-center gap-5">
<a href="/privacy" className="hover:text-neutral-900">Privacy</a>
<a href="/terms" className="hover:text-neutral-900">Terms</a>
<a href="/dpa" className="hover:text-neutral-900">DPA</a>
</div>
</div>
</footer>
);
}