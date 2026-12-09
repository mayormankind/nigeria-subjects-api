import { NextRequest, NextResponse } from "next/server";
import { CURRICULUM, SOURCE, subjectsData } from "@/app/data/subjects";
import { CORS_HEADERS, corsPreflight } from "@/app/lib/cors";
import { isRateLimited } from "@/app/lib/rate-limit";

function normalizeLevel(input: string): string {
  return input.trim().toLowerCase().replace(/[\s-]/g, "_");
}

export function OPTIONS() {
  return corsPreflight();
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ level: string }> },
) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Try again in a minute." },
      { status: 429, headers: { ...CORS_HEADERS, "Retry-After": "60" } },
    );
  }

  const { level: levelRaw } = await params;
  const level = normalizeLevel(levelRaw);

  if (!level) {
    return NextResponse.json(
      { error: "Invalid level provided" },
      { status: 400, headers: CORS_HEADERS },
    );
  }

  const subjects = subjectsData[level];

  if (!subjects) {
    return NextResponse.json(
      { error: "Level not found" },
      { status: 404, headers: CORS_HEADERS },
    );
  }

  const filter = req.nextUrl.searchParams.get("contains")?.toLowerCase();
  const filtered = filter
    ? subjects.filter((subject) => subject.toLowerCase().includes(filter))
    : subjects;

  return NextResponse.json(
    {
      level,
      count: filtered.length,
      total: subjects.length,
      subjects: filtered,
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
