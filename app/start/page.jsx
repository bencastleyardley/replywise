import SubscribeForm from "@/components/SubscribeForm";
export const metadata = { title: "Get Started — Replywise" };


export default function StartPage() {
return (
<main className="max-w-3xl mx-auto px-4 py-16">
<h1 className="text-3xl md:text-4xl font-semibold text-center">Get started</h1>
<p className="mt-2 text-center text-neutral-600">Tell us about your business. We'll set up your 10 free replies.</p>
<div className="mt-8 rounded-2xl border border-neutral-200 p-6">
<SubscribeForm />
</div>
</main>
);
}