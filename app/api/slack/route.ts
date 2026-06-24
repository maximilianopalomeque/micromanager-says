import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { normalizeLang, randomPhrase } from "../util";

// node:crypto needs the Node.js runtime; a fresh phrase on every request.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_CACHE = { "Cache-Control": "no-store, max-age=0" };
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Cache-Control": "no-store, max-age=0",
};

// Reject Slack requests whose timestamp drifts more than 5 minutes (replay guard).
const MAX_SKEW_SECONDS = 60 * 5;

function phraseResponse(langInput: string | null, headers: HeadersInit) {
  return NextResponse.json(
    { response_type: "in_channel", text: randomPhrase(normalizeLang(langInput)) },
    { headers },
  );
}

function deny(status: number, error: string) {
  return NextResponse.json({ error }, { status, headers: NO_CACHE });
}

/**
 * Verifies a request genuinely came from Slack using the app's signing secret.
 * https://api.slack.com/authentication/verifying-requests-from-slack
 */
function isValidSlackRequest(
  rawBody: string,
  signature: string | null,
  timestamp: string | null,
  secret: string,
): boolean {
  if (!signature || !timestamp) return false;

  const ts = Number(timestamp);
  if (!Number.isFinite(ts)) return false;
  if (Math.abs(Date.now() / 1000 - ts) > MAX_SKEW_SECONDS) return false;

  const base = `v0:${timestamp}:${rawBody}`;
  const expected =
    "v0=" + crypto.createHmac("sha256", secret).update(base).digest("hex");

  // Constant-time compare; bail early if lengths differ (timingSafeEqual throws).
  const expectedBuf = Buffer.from(expected, "utf8");
  const signatureBuf = Buffer.from(signature, "utf8");
  if (expectedBuf.length !== signatureBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, signatureBuf);
}

// Public API: open GET for any bot/site/curl (same as /api/phrase, Slack shape).
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  return phraseResponse(searchParams.get("lang"), CORS);
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

// Slash commands: Slack always POSTs a signed, form-urlencoded payload.
// We only answer verified, slash-command-shaped requests.
export async function POST(request: Request) {
  const secret = process.env.SLACK_SIGNING_SECRET;
  if (!secret) {
    return deny(503, "Slack verification is not configured on the server.");
  }

  // Read the RAW body first: the signature is computed over the exact bytes.
  const rawBody = await request.text();
  const signature = request.headers.get("x-slack-signature");
  const timestamp = request.headers.get("x-slack-request-timestamp");

  if (!isValidSlackRequest(rawBody, signature, timestamp, secret)) {
    return deny(401, "Invalid or missing Slack signature.");
  }

  // Make sure it actually is a slash-command payload, not some other body.
  const params = new URLSearchParams(rawBody);
  const command = params.get("command");
  if (!command || !command.startsWith("/")) {
    return deny(400, "Not a Slack slash command payload.");
  }

  // The command argument ("/micromanager en") selects the language.
  return phraseResponse(params.get("text"), NO_CACHE);
}
