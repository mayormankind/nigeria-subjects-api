// Simple in-memory rate limit for the public read-only API.
// Each serverless instance keeps its own counters, so this is a guard
// against accidental hammering, not a hard global limit.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 120;

type Entry = { count: number; resetAt: number };
const hits = new Map<string, Entry>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || now >= entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}
