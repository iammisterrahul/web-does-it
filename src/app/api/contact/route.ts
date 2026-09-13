import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { checkRateLimit, clientKey } from "@/lib/rate-limit";
import { sendContactEnquiry } from "@/lib/email";

/** Node runtime: the email SDK and the limiter both want a real Node process. */
export const runtime = "nodejs";
/** Never cached — every POST must reach the handler. */
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;

export async function POST(request: Request) {
  // --- 1. Same-origin check -------------------------------------------------
  // The form is only ever submitted from our own pages; anything else is
  // either a misconfiguration or someone else's script.
  const origin = request.headers.get("origin");
  if (origin) {
    const allowed = new Set(
      [
        process.env.NEXT_PUBLIC_SITE_URL,
        request.headers.get("host") ? `https://${request.headers.get("host")}` : null,
        request.headers.get("host") ? `http://${request.headers.get("host")}` : null,
      ].filter(Boolean) as string[],
    );

    if (![...allowed].some((value) => origin === value.replace(/\/$/, ""))) {
      return NextResponse.json(
        { ok: false, message: "Request blocked." },
        { status: 403 },
      );
    }
  }

  // --- 2. Rate limit --------------------------------------------------------
  const key = clientKey(request.headers);
  const limit = checkRateLimit(key);
  if (!limit.allowed) {
    const retryAfter = Math.max(
      1,
      Math.ceil((limit.resetAt - Date.now()) / 1000),
    );
    return NextResponse.json(
      {
        ok: false,
        message:
          "You've sent a few enquiries already. Please email us directly and we'll pick it up from there.",
      },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  // --- 3. Parse, with a size ceiling ---------------------------------------
  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, message: "That message is too long." },
        { status: 413 },
      );
    }
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      { ok: false, message: "We couldn't read that submission." },
      { status: 400 },
    );
  }

  // --- 4. Server-side validation (never trust the client) -------------------
  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // --- 5. Honeypot ----------------------------------------------------------
  // Return 200 so a bot cannot distinguish rejection from success.
  if (data.website) {
    return NextResponse.json({ ok: true, message: "Thanks — we'll be in touch." });
  }

  // --- 6. Deliver -----------------------------------------------------------
  const result = await sendContactEnquiry(data, {
    submittedAt: new Date(),
    ip: key,
  });

  if (!result.ok) {
    if (result.reason === "not-configured") {
      // Email is not wired up yet. Be honest rather than pretending it sent.
      return NextResponse.json(
        {
          ok: false,
          message:
            "Our enquiry inbox isn't connected yet. Please email us directly and we'll reply straight away.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        ok: false,
        message:
          "Something went wrong on our end. Please try again, or email us directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks — your enquiry is with us. We'll reply within one business day.",
  });
}

/** Anything other than POST is not a thing this endpoint does. */
export async function GET() {
  return NextResponse.json(
    { ok: false, message: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
