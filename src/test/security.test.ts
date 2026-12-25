import { describe, expect, it } from "vitest";
import { checkRateLimit, isPayloadTooLarge } from "@/lib/security";

describe("security helpers", () => {
  it("enforces sliding-window rate limit per key", () => {
    const key = `test-rl-${Date.now()}`;
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    const blocked = checkRateLimit(key, 2, 10_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);
  });

  it("blocks oversized payloads via content-length", () => {
    const big = new Request("https://buildicy.com/api/track", {
      method: "POST",
      headers: { "content-length": "99999" },
    });
    const small = new Request("https://buildicy.com/api/track", {
      method: "POST",
      headers: { "content-length": "512" },
    });
    expect(isPayloadTooLarge(big, 16_384)).toBe(true);
    expect(isPayloadTooLarge(small, 16_384)).toBe(false);
  });
});
