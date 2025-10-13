export const metadata = { title: "FAQ — Replywise" };


const faqs = [
{ q: "What platforms do you support?", a: "Google, Facebook, and Yelp to start. More coming soon." },
{ q: "Can I edit replies before sending?", a: "Yes. Every AI draft is editable before you publish." },
{ q: "Do you auto-send replies?", a: "On Pro, you can enable rules: auto-send 4–5★, hold 1–2★ for review." },
{ q: "Is there a free trial?", a: "Your first 10 AI replies are free. No credit card required." },
{ q: "Can I cancel anytime?", a: "Yes, plans are month-to-month." },
];


export default function FAQPage() {
return (
<main className="max-w-4xl mx-auto px-4 py-16">
<h1 className="text-3xl md:text-4xl font-semibold text-center">Frequently asked questions</h1>
<div className="mt-10 divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
{faqs.map((f, i) => (
<details key={i} className="group p-6">
<summary className="flex cursor-pointer list-none items-center justify-between gap-4">
<span className="text-base md:text-lg font-medium">{f.q}</span>
<span className="text-neutral-400 group-open:rotate-45 transition">+</span>
</summary>
<p className="mt-3 text-neutral-700">{f.a}</p>
</details>
))}
</div>
</main>
);
}