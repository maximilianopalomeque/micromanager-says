import { NextResponse } from "next/server";
import { normalizeLang, randomPhrase } from "../util";

// A fresh random phrase on every request (never cached).
export const dynamic = "force-dynamic";

const HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "no-store, max-age=0",
};

/** Slack slash-command compatible payload. */
function slackPayload(langInput: string | null) {
  const lang = normalizeLang(langInput);
  return NextResponse.json(
    { response_type: "in_channel", text: randomPhrase(lang) },
    { headers: HEADERS },
  );
}

// e.g. https://micromanager-says.vercel.app/api/slack?lang=es-AR
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  return slackPayload(searchParams.get("lang"));
}

// Slack slash commands POST application/x-www-form-urlencoded.
// The optional command argument (e.g. "/micromanager en") arrives as `text`.
export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  let langInput = searchParams.get("lang");
  try {
    const form = await request.formData();
    const text = form.get("text");
    if (typeof text === "string" && text.trim()) langInput = text;
  } catch {
    /* not form-encoded: fall back to the query string */
  }
  return slackPayload(langInput);
}
