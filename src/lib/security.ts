/**
 * Lightweight in-memory sliding-window rate limiter & payload size guard.
 * Protects public API routes against spam/abuse bursts while keeping overhead near zero.
 */

type Bucket = {
  count: number;
  resetAt: number;
};

const MAX_BUCKETS = 10_000;
const GLOBAL_RL_KEY = "__buildicy_rate_limit_buckets__";

function getBuckets(): Map<string, Bucket> {
  const g = globalThis as Record<string, unknown>;
  const existing = g[GLOBAL_RL_KEY] as Map<string, Bucket> | undefined;
  if (existing) return existing;
  const created = new Map<string, Bucket>();
  g[GLOBAL_RL_KEY] = created;
  return created;
}

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const buckets = getBuckets();

  // Opportunistic bound to keep memory strictly capped under heavy traffic.
  if (buckets.size > MAX_BUCKETS) {
    for (const [k, b] of buckets.entries()) {
      if (b.resetAt <= now) buckets.delete(k);
    }
    if (buckets.size > MAX_BUCKETS) {
      const firstKey = buckets.keys().next().value;
      if (typeof firstKey === "string") buckets.delete(firstKey);
    }
  }

  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function isPayloadTooLarge(request: Request, maxBytes = 65_536): boolean {
  const raw = request.headers.get("content-length");
  if (!raw) return false;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > maxBytes;
}
