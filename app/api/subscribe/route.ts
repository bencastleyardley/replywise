// File: app/api/subscribe/route.ts
import { NextResponse } from "next/server";


// In‑memory throttle by IP (resets on deploy). Replace with Upstash/Redis for prod.
const BUCKET: Record<string, { count: number; ts: number }> = {};
const WINDOW_MS = 60_000; // 60s
const MAX_REQS = 5; // per window per IP


function getIp(req: Request) {
// Next.js behind Vercel: use x-forwarded-for
const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0]?.trim();
return ip || "unknown";
}


function rateLimit(ip: string) {
const now = Date.now();
const rec = BUCKET[ip];
if (!rec || now - rec.ts > WINDOW_MS) {
BUCKET[ip] = { count: 1, ts: now };
return false; // not limited
}
rec.count += 1;
if (rec.count > MAX_REQS) return true;
return false;
}


export async function POST(req: Request) {
try {
const ip = getIp(req);
if (rateLimit(ip)) {
return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });
}


const contentType = req.headers.get("content-type") || "";
let body: any = {};
if (contentType.includes("application/json")) {
body = await req.json();
} else if (contentType.includes("application/x-www-form-urlencoded")) {
const form = await req.formData();
body = Object.fromEntries(form.entries());
} else {
return NextResponse.json({ ok: false, error: "Unsupported content type" }, { status: 415 });
}


const { email = "", name = "", company = "", hp = "" } = body;


// Honeypot (should stay empty)
if (typeof hp === "string" && hp.trim().length > 0) {
return NextResponse.json({ ok: true }); // pretend success
}


// Basic validation
const emailOk = typeof email === "string" && /.+@.+\..+/.test(email);
if (!emailOk) {
return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
}


const GOOGLE_SHEETS_WEBHOOK = "https://script.google.com/macros/s/AKfycby7j2lhSSCkHAUj5nzgHeIcIerzpEPSu4LJNEvyjsJ7yDk3x8K8cQOTb5bycm45g64MsA/exec"; // paste your URL

await fetch(GOOGLE_SHEETS_WEBHOOK, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, name, company, ip }),
});


console.log("[subscribe]", { email, name, company, ip });


return NextResponse.json({ ok: true });
} catch (err) {
console.error("/api/subscribe error", err);
return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
}
}


// Optional: HEAD for uptime checks
export async function HEAD() {
return new NextResponse(null, { status: 200 });
}