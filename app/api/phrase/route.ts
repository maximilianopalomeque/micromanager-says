import { NextResponse } from "next/server";
import { normalizeLang, randomPhrase, SITE_URL } from "../util";

// A fresh random phrase on every request (never cached).
export const dynamic = "force-dynamic";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Cache-Control": "no-store, max-age=0",
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lang = normalizeLang(searchParams.get("lang"));
  return NextResponse.json(
    { phrase: randomPhrase(lang), lang, url: SITE_URL },
    { headers: CORS },
  );
}
