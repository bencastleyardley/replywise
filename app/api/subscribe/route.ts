// File: app/api/subscribe/route.ts
import { NextResponse } from "next/server";

// ─────────────────────────────────────────────────────────────────────────────
// Rate limiting (simple in-memory bucket; resets on deploy)
// ─────────────────────────────────────────────────────────────────────────────
const BUCKET: Record<string, { count: number; ts: number }> = {};
const WINDOW_MS = 60_000; // 60s
const MAX_REQS = 5;       // per window per IP

function getIp(req: Request) {
  // On Vercel/Next, client IP is forwarded via this header
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0]?.trim();
  return ip || "unknown";
}

function rateLimit(ip: string) {
  const now = Date.now();
  const rec = BUCKET[ip];
  if (!rec || now - rec.ts > WINDOW_MS) {
    BUCKET[ip] = { count: 1, ts: now };
    return false;
  }
  rec.count += 1;
  return rec.count > MAX_REQS;
}

// ─────────────────────────────────────────────────────────────────────────────
// Types and helpers
// ─────────────────────────────────────────────────────────────────────────────
type SubscribePayload = {
  email?: string;
  name?: string;
  company?: string;
  hp?: string; // honeypot
};

function ensureString(v: unknown): string {
  return typeof v === "string" ? v : "";
}

// ─────────────────────────────────────────────────────────────────────────────
// Google Sheets webhook + shared secret (as requested)
// For production, prefer storing these in env vars on Vercel.
// ─────────────────────────────────────────────────────────────────────────────
const GOOGLE_SHEETS_WEBHOOK =
  "https://script.google.com/macros/s/AKfycby7j2lhSSCkHAUj5nzgHeIcIerzpEPSu4LJNEvyjsJ7yDk3x8K8cQOTb5bycm45g64MsA/exec";
const GS_SHARED_SECRET = "c53f4e47-1db8-4d1d-9f83-02aa3b6a7fb4";

// ─────────────────────────────────────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────────────────────────────────────
export async function POST(req: Request) {
  try {
    const ip = getIp(req);
    if (rateLimit(ip)) {
      return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });
    }

    // Parse body with types
    const contentType = req.headers.get("content-type") || "";
    let parsed: SubscribePayload = {};

    if (contentType.includes("application/json")) {
      const json = (await req.json()) as unknown;
      parsed = (json && typeof json === "object" ? json : {}) as SubscribePayload;
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const form = await req.formData();
      const obj: Record<string, string> = {};
      for (const [k, v] of form.entries()) {
        obj[k] = typeof v === "string" ? v : String(v);
      }
      parsed = obj as unknown as SubscribePayload;
    } else {
      return NextResponse.json({ ok: false, error: "Unsupported content type" }, { status: 415 });
    }

    const email = ensureString(parsed.email);
    const name = ensureString(parsed.name);
    const company = ensureString(parsed.company);
    const hp = ensureString(parsed.hp);

    // Honeypot must be empty
    if (hp.trim().length > 0) {
      // Pretend success so bots don't probe further
      return NextResponse.json({ ok: true });
    }

    // Basic validation
    const emailOk = /.+@.+\..+/.test(email);
    if (!emailOk) {
      return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
    }

    // Send to Google Sheets Web App (with shared secret in body)
    try {
      const resp = await fetch(GOOGLE_SHEETS_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, company, ip, secret: GS_SHARED_SECRET }),
      });

      if (!resp.ok) {
        const txt = await resp.text().catch(() => "");
        console.error("[subscribe] Sheets webhook failed:", resp.status, txt);
        // Don't expose details to the client
      }
    } catch (err) {
      console.error("[subscribe] Sheets webhook error:", err);
      // Continue; we still acknowledge receipt to client
    }

    console.log("[subscribe]", { email, name, company, ip });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("/api/subscribe error", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

// Optional uptime check
export async function HEAD() {
  return new NextResponse(null, { status: 200 });
}
