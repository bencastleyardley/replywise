export const metadata = { title: "Demo — Replywise" };


export default function DemoPage() {
return (
<main className="max-w-5xl mx-auto px-4 py-16">
<h1 className="text-3xl md:text-4xl font-semibold text-center">2-minute demo</h1>
<p className="mt-2 text-center text-neutral-600">See how to connect, approve, and send.</p>
<div className="mt-8 aspect-video rounded-2xl border border-neutral-200 overflow-hidden">
{/* Replace the src with your Loom share URL */}
<iframe
className="w-full h-full"
src="https://www.loom.com/embed/your-looom-id"
allow="autoplay; encrypted-media"
allowFullScreen
title="Replywise demo"
/>
</div>
</main>
);
}