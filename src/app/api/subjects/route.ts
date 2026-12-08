import { NextRequest, NextResponse } from "next/server";
import { CURRICULUM, LEVELS, SOURCE, subjectsData } from "@/app/data/subjects";
import { CORS_HEADERS, corsPreflight } from "@/app/lib/cors";
import { isRateLimited } from "@/app/lib/rate-limit";

export function OPTIONS() {
  return corsPreflight();
}

// Discovery endpoint. Lists every level, its subject count and its URL.
export async function GET(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Try again in a minute." },
      { status: 429, headers: { ...CORS_HEADERS, "Retry-After": "60" } },
    );
  }

  const base = `${req.nextUrl.origin}/api/subjects`;
  const levels = LEVELS.map((level) => ({
    level,
    count: subjectsData[level].length,
    url: `${base}/${level}`,
  }));

  return NextResponse.json(
    {
      levels,
      totalLevels: levels.length,
      curriculum: CURRICULUM,
      source: SOURCE,
    },
    {
      headers: {
        ...CORS_HEADERS,
        "Cache-Control": "public, max-age=86400",
      },
    },
  );
}
