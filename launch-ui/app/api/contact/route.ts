import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email/gmail";
import { validateContactPayload } from "@/lib/contact/validation";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 12_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 4;
const attempts = new Map<string, { count: number; resetAt: number }>();

function json(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

function isAllowedOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const allowed = (process.env.CONTACT_ALLOWED_ORIGINS ??
    "https://aliazadnetworks.com,https://www.aliazadnetworks.com,https://aliazadnetworks.netlify.app")
    .split(",").map((item) => item.trim().replace(/\/$/, "")).filter(Boolean);
  return allowed.includes(origin.replace(/\/$/, ""));
}

function isRateLimited(key: string) {
  const now = Date.now();
  // Opportunistically remove expired entries and bound memory use.
  for (const [storedKey, entry] of attempts) {
    if (entry.resetAt <= now) attempts.delete(storedKey);
  }
  if (attempts.size > 5_000) attempts.clear();

  const current = attempts.get(key);
  if (!current) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) return json("Request could not be verified. Refresh and try again.", 403);

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) return json("Your message is too large.", 413);

  // Use hosting-provider supplied client IP headers. If unavailable, do not
  // put every visitor into one shared "unknown" bucket; enforce a shared/WAF
  // rate limit at the hosting layer for that deployment.
  const clientIp =
    request.headers.get("x-nf-client-connection-ip") ??
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (clientIp && isRateLimited(clientIp)) {
    return json("Too many submissions. Please wait and try again.", 429);
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return json("Your message is too large.", 413);
    body = JSON.parse(raw);
  } catch {
    return json("The submitted information is not valid.", 400);
  }

  const result = validateContactPayload(body);
  if (!result.ok) return json(result.message, 400);
  if (result.data.website) return NextResponse.json({ message: "Your enquiry has been received." });

  try {
    await sendContactEmail(result.data);
    return NextResponse.json({ message: "Your enquiry has been sent successfully." });
  } catch (error) {
    console.error("Contact email delivery failed", error instanceof Error ? error.message : "Unknown error");
    return json("We could not send your enquiry right now. Please try again later or email connect@aliazadnetworks.com.", 503);
  }
}

export function GET() {
  return json("Method not allowed.", 405);
}
