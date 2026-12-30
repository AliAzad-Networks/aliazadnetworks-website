import { NextRequest, NextResponse } from "next/server";
import { sendFeedbackEmail } from "@/lib/email/gmail";
import { validateFeedbackPayload } from "@/lib/contact/validation";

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
  if (!isAllowedOrigin(request))
    return json("Request could not be verified. Refresh and try again.", 403);

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES)
    return json("Your feedback is too large.", 413);

  const clientIp =
    request.headers.get("x-nf-client-connection-ip") ??
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (clientIp && isRateLimited(clientIp))
    return json("Too many submissions. Please wait and try again.", 429);

  let body: unknown;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES)
      return json("Your feedback is too large.", 413);
    body = JSON.parse(raw);
  } catch {
    return json("The submitted information is not valid.", 400);
  }

   const result = validateFeedbackPayload(body);
  if (!result.ok) return json(result.message, 400);

  try {
    await sendFeedbackEmail(result.data);
    return NextResponse.json({
      message: "Thank you for your feedback. It has been delivered to our team.",
    });
  } catch (error) {
    console.error(
      "Feedback email delivery failed",
      error instanceof Error ? error.message : "Unknown error"
    );
    return json(
      "We could not send your feedback right now. Please try again later or email connect@aliazadnetworks.com.",
      503
    );
  }
}

export function GET() {
  return json("Method not allowed.", 405);
}