"use client";

import { useMemo, useState } from "react";

/* ========= Small, self-contained components ========= */

function Header() {
  return (
    <header className="max-w-5xl mx-auto px-4 pt-8 pb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-emerald-600" />
          <span className="font-semibold">Replywise</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-600">
          <a href="#how" className="hover:text-neutral-900">How it works</a>
          <a href="#pricing" className="hover:text-neutral-900">Pricing</a>
          <a href="#faq" className="hover:text-neutral-900">FAQ</a>
          <a href="#start" className="rounded-lg bg-neutral-900 text-white px-4 py-2">Start free</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-4 pt-12 pb-8 md:pt-16 md:pb-10">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
          Reply to every review in seconds.
        </h1>
        <p className="mt-4 text-lg text-neutral-600 leading-relaxed max-w-[42ch] mx-auto">
          Save hours. Win more customers. AI drafts your Google, Facebook, and Yelp review
          replies. Approve and send in minutes.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a id="start" href="#pricing" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 font-medium shadow">
            Start free — 10 replies included
          </a>
          <a href="#demo" className="text-neutral-600 hover:text-neutral-900 py-3">See 2-min demo</a>
        </div>
        <p className="mt-6 text-sm text-neutral-500">
          “Our response time went from days to minutes.” — <span className="italic">Kelly, Salon Owner</span>
        </p>
      </div>
    </section>
  );
}

function ReplyPreview() {
  return (
    <section className="max-w-5xl mx-auto px-4 pb-8">
      <div className="mx-auto max-w-2xl rounded-2xl border border-neutral-200 p-4 shadow-sm">
        <div className="text-sm text-neutral-500">New Google review · 5★</div>
        <p className="mt-2 text-neutral-800">“Amazing service and super friendly staff. Will be back!”</p>
        <div className="mt-3 rounded-xl bg-neutral-50 p-3">
          <div className="text-xs text-neutral-500 mb-1">AI draft (on-brand):</div>
          <p className="text-neutral-800">
            Thanks so much for the kind words, <span className="italic">[Name]</span>! We’re thrilled you had a great
            experience and can’t wait to see you again.
          </p>
        </div>
        <div className="mt-3 flex gap-2">
          <button className="rounded-xl bg-amber-50 text-amber-700 px-3.5 py-2 text-sm">Edit</button>
          <button className="rounded- xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-sm rounded-xl">Send</button>
        </div>
      </div>
    </section>
  );
}

function IndustryStrip() {
  return (
    <section className="max-w-5xl mx-auto px-4 pt-2 pb-2">
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-500">
        <span className="rounded-lg bg-neutral-100 px-2.5 py-1.5">restaurants</span>
        <span className="rounded-lg bg-neutral-100 px-2.5 py-1.5">salons</span>
        <span className="rounded-lg bg-neutral-100 px-2.5 py-1.5">home services</span>
        <span className="rounded-lg bg-neutral-100 px-2.5 py-1.5">dental</span>
        <span className="rounded-lg bg-neutral-100 px-2.5 py-1.5">auto repair</span>
        <span className="rounded-lg bg-neutral-100 px-2.5 py-1.5">med spas</span>
      </div>
    </section>
  );
}

function ProofStats() {
  return (
    <section className="max-w-5xl mx-auto px-4 pb-8 md:pb-12">
      <div className="grid gap-4 md:grid-cols-2">
        {/* Time stat */}
        <div className="p-5 rounded-2xl border border-neutral-200">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" /><path d="M12 7v6l4 2" />
              </svg>
            </span>
            <div className="text-xl md:text-2xl font-semibold">From 4 days → minutes</div>
          </div>
          <div className="mt-3 h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
            <div className="h-full bg-neutral-300" style={{ width: "85%" }} />
            <div className="h-full bg-emerald-500" style={{ width: "15%" }} />
          </div>
          <p className="mt-3 text-neutral-700">Same-day replies by default.</p>
          <details className="mt-2 text-xs text-neutral-500">
            <summary className="cursor-pointer select-none">Source</summary>
            Industry benchmarks (e.g., ReviewTrackers) on average review response time.
          </details>
        </div>

        {/* Revenue stat */}
        <div className="p-5 rounded-2xl border border-neutral-200">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 17h18" /><path d="M6 13l5-5 4 4 5-5" />
              </svg>
            </span>
            <div className="text-xl md:text-2xl font-semibold">~46% more revenue</div>
          </div>
          <p className="mt-3 text-neutral-700">Replying beats silence—by a lot.</p>
          <details className="mt-2 text-xs text-neutral-500">
            <summary className="cursor-pointer select-none">Source & calc</summary>
            Womply cohorts: +33% vs. average for &gt;20% repliers and −9% for never repliers → 1.33 ÷ 0.91 ≈ 1.46 (≈46%).
          </details>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="max-w-5xl mx-auto px-4 py-12 md:py-16 border-t border-neutral-200">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* 1) Connect */}
        <div className="p-5 rounded-2xl border border-neutral-200">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">1) Connect</h3>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 1 0-7l1-1a5 5 0 0 1 7 7l-1 1"/><path d="M14 11a5 5 0 0 1 0 7l-1 1a5 5 0 0 1-7-7l1-1"/></svg>
            </span>
          </div>
          <p className="mt-3 text-neutral-600">Link Google, Facebook, and Yelp.</p>
          <div className="mt-4 flex items-center gap-4 text-neutral-400">
            {/* Google */}
            <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current" aria-label="Google">
              <path d="M12.24 10.29v3.54h5.86c-.26 1.5-1.77 4.4-5.86 4.4-3.53 0-6.41-2.92-6.41-6.52s2.88-6.52 6.41-6.52c2.01 0 3.37.86 4.15 1.6l2.82-2.72C17.56 2.6 15.2 1.5 12.24 1.5 6.84 1.5 2.5 5.86 2.5 11.2c0 5.34 4.34 9.7 9.74 9.7 5.63 0 9.34-3.95 9.34-9.53 0-.64-.07-1.12-.16-1.61H12.24z"/>
            </svg>
            {/* Facebook */}
            <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current" aria-label="Facebook">
              <path d="M13.5 22v-8h2.7l.4-3h-3.1V8.8c0-.9.3-1.5 1.6-1.5H16.7V4.6c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2.8v8h2.7z"/>
            </svg>
            {/* Yelp */}
            <svg width="24" height="24" viewBox="0 0 24 24" className="fill-current" aria-label="Yelp">
              <path d="M10.66 2.01c-.55-.13-1.12.2-1.27.76l-1.67 6.2c-.15.55.17 1.11.72 1.26l2.53.68c.55.15 1.12-.18 1.27-.73l1.67-6.2c.15-.55-.17-1.11-.73-1.26l-2.52-.71zm7.91 5.48l-4.9 3.5c-.46.33-.56.97-.22 1.43l1.56 2.18c.33.46.97.56 1.43.22l4.9-3.5c.46-.33.56-.97.22-1.43l-1.56-2.18c-.34-.46-.98-.55-1.43-.22zM6.27 12.23l-3.6.54c-.57.08-.96.61-.88 1.18l.44 3.02c.08.57.61.96 1.18.88l3.6-.54c.57-.08.96-.61.88-1.18l-.44-3.02c-.08-.57-.61-.96-1.18-.88zm6.06 3.19l-2.07 2.66c-.35.45-.27 1.09.18 1.43l2.4 1.82c.45.35 1.09.26 1.43-.18l2.07-2.65c.35-.45.27-1.09-.18-1.44l-2.4-1.82c-.45-.34-1.09-.26-1.43.18z"/>
            </svg>
          </div>
        </div>

        {/* 2) Learn */}
        <div className="p-5 rounded-2xl border border-neutral-200">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">2) Learn</h3>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l6-6"/><path d="M15 3l6 6"/><rect x="12" y="12" width="9" height="2" transform="rotate(45 12 12)" rx="1"/></svg>
            </span>
          </div>
          <p className="mt-3 text-neutral-600">We match your brand voice from past replies or website copy.</p>
        </div>

        {/* 3) Edit / Send */}
        <div className="p-5 rounded-2xl border border-neutral-200">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">3) Edit / Send</h3>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5l4 4L7 19l-4 1 1-4 12.5-12.5z"/></svg>
            </span>
          </div>
          <p className="mt-3 text-neutral-600">Tweak in seconds or send as-is.</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-2xl bg-emerald-50 text-emerald-700 px-3.5 py-2">
              <svg width="18" height="18" viewBox="0 0 24 24" className="fill-current"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg>
              <span className="text-sm font-medium">Send</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-2xl bg-amber-50 text-amber-700 px-3.5 py-2">
              <svg width="18" height="18" viewBox="0 0 24 24" className="stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5l4 4L7 19l-4 1 1-4 12.5-12.5z"/></svg>
              <span className="text-sm font-medium">Edit</span>
            </span>
          </div>
        </div>

        {/* 4) Grow */}
        <div className="p-5 rounded-2xl border border-neutral-200">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">4) Grow</h3>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17h18"/><path d="M4 12l4 4 6-6 4 4 4-4"/></svg>
            </span>
          </div>
          <p className="mt-3 text-neutral-600">Consistent replies improve trust, ratings, and local SEO.</p>
        </div>
      </div>
    </section>
  );
}

function SavingsCalculator() {
  const [reviewsPerMonth, setReviewsPerMonth] = useState<number>(100);
  const [hourly, setHourly] = useState<number>(50);

  const result = useMemo(() => {
    const MANUAL_MIN = 7;
    const AI_MIN = 0.5; // 30 seconds
    const manualMin = reviewsPerMonth * MANUAL_MIN;
    const aiMin = reviewsPerMonth * AI_MIN;
    const savedMin = Math.max(0, manualMin - aiMin);
    const savedHrs = savedMin / 60;
    const savedDollar = savedHrs * (hourly || 0);
    const fmt = (n: number) => (Math.round(n * 10) / 10).toFixed(1);
    return {
      manualMin: fmt(manualMin),
      aiMin: fmt(aiMin),
      savedMin: fmt(savedMin),
      savedHrs: fmt(savedHrs),
      savedDollar: fmt(savedDollar),
    };
  }, [reviewsPerMonth, hourly]);

  return (
    <section className="max-w-5xl mx-auto px-4 pb-8 md:pb-12">
      <div className="rounded-2xl border border-neutral-200 p-5 md:p-6">
        <h3 className="font-medium text-lg">Estimate your time & cost savings</h3>
        <p className="mt-1 text-neutral-600 text-sm">We assume ~7 min manual vs ~30 sec with AI.</p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="text-sm text-neutral-600">Reviews per month</span>
            <input
              type="number"
              min={0}
              value={reviewsPerMonth}
              onChange={(e) => setReviewsPerMonth(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2"
            />
          </label>
          <label className="block">
            <span className="text-sm text-neutral-600">Hourly value of time ($)</span>
            <input
              type="number"
              min={0}
              step={5}
              value={hourly}
              onChange={(e) => setHourly(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2"
            />
          </label>
        </div>

        <div className="mt-4 text-neutral-800 text-sm">
          Manual: <strong>{result.manualMin}</strong> min • With AI: <strong>{result.aiMin}</strong> min →{" "}
          <strong>{result.savedMin} min ({result.savedHrs} hrs)</strong> saved / month
          {hourly ? <> (~${result.savedDollar} value)</> : null}
        </div>

        <p className="mt-3 text-xs text-neutral-500">
          Tip: For multi-location businesses, multiply the hours by number of locations.
        </p>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="max-w-5xl mx-auto px-4 py-12 md:py-16 border-t border-neutral-200">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-2xl md:text-3xl font-semibold">Simple pricing. Cancel anytime.</h2>
        <div className="mt-6 rounded-2xl border border-neutral-200 p-6 md:p-8">
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-4xl font-semibold">$59</span><span className="text-neutral-600">/mo</span>
          </div>
          <p className="mt-2 text-neutral-600">All platforms, Autopilot, Alerts, Weekly summary</p>
          <a href="#start" className="mt-6 inline-block rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 font-medium shadow">
            Start free — 10 replies included
          </a>
          <p className="mt-3 text-sm text-neutral-500">Or <a href="#" className="underline">Starter $29/mo</a> for one platform.</p>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl border border-neutral-200">
          <h4 className="font-medium">Can I edit replies?</h4>
          <p className="mt-2 text-neutral-600">Yes—every reply is editable before sending.</p>
        </div>
        <div className="p-5 rounded-2xl border border-neutral-200">
          <h4 className="font-medium">Auto-reply to bad reviews?</h4>
          <p className="mt-2 text-neutral-600">Off by default; you control it with rules.</p>
        </div>
        <div className="p-5 rounded-2xl border border-neutral-200">
          <h4 className="font-medium">Free trial?</h4>
          <p className="mt-2 text-neutral-600">First 10 AI replies free. No credit card.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-4 pt-8 pb-24 md:pb-12 border-t border-neutral-200 text-sm text-neutral-500">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Replywise</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-neutral-700">Privacy</a>
          <a href="#" className="hover:text-neutral-700">Terms</a>
          <a href="#" className="hover:text-neutral-700">DPA</a>
        </div>
      </div>
    </footer>
  );
}

/* ========= Page ========= */

export default function Page() {
  return (
    <>
      <Header />
      <Hero />
      <ReplyPreview />
      <IndustryStrip />
      <ProofStats />
      <HowItWorks />
      <SavingsCalculator />
      <Pricing />
      <FAQ />
      <Footer />
    </>
  );
}
