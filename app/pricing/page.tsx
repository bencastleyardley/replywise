export const metadata = { title: "Pricing — Replywise" };


export default function PricingPage() {
return (
<main className="max-w-5xl mx-auto px-4 py-16">
<h1 className="text-3xl md:text-4xl font-semibold text-center">Simple pricing. Cancel anytime.</h1>


<div className="mt-8 grid md:grid-cols-2 gap-6">
{/* Starter */}
<div className="rounded-2xl border border-neutral-200 p-6">
<h2 className="text-xl font-semibold">Starter</h2>
<p className="mt-1 text-neutral-600">One platform (Google or Facebook or Yelp)</p>
<div className="mt-4 flex items-baseline gap-2">
<span className="text-4xl font-semibold">$29</span><span className="text-neutral-600">/mo</span>
</div>
<ul className="mt-4 space-y-2 text-neutral-700 text-sm">
<li>• AI-drafted replies</li>
<li>• Edit & send workflow</li>
<li>• Weekly summary</li>
</ul>
<a href="/start" className="mt-6 inline-block rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5">Start free</a>
</div>


{/* Pro */}
<div className="rounded-2xl border border-neutral-200 p-6">
<h2 className="text-xl font-semibold">Pro</h2>
<p className="mt-1 text-neutral-600">All platforms + Autopilot + Alerts</p>
<div className="mt-4 flex items-baseline gap-2">
<span className="text-4xl font-semibold">$59</span><span className="text-neutral-600">/mo</span>
</div>
<ul className="mt-4 space-y-2 text-neutral-700 text-sm">
<li>• Everything in Starter</li>
<li>• Autopilot rules (auto-send 5★, hold 1–2★)</li>
<li>• Email/SMS alerts</li>
</ul>
<a href="/start" className="mt-6 inline-block rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5">Start free</a>
</div>
</div>


<p className="mt-6 text-center text-sm text-neutral-500">First 10 AI replies free. No credit card.</p>
</main>
);
}