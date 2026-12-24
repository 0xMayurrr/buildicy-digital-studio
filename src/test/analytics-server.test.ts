import { describe, expect, it } from "vitest";
import {
  extractGeoInfo,
  extractReferrerHost,
  hashVisitor,
  isBotUserAgent,
  normalizePath,
  parseBrowser,
  parseDeviceType,
} from "@/lib/analytics-server";
import { escapeCsvCell } from "@/lib/analytics-client";

describe("analytics-server helpers", () => {
  it("extracts Cloudflare geo headers accurately", () => {
    const req = new Request("https://buildicy.com/api/track", {
      headers: {
        "cf-ipcountry": "IN",
        "cf-region": "Karnataka",
        "cf-ipcity": "Bengaluru",
        "cf-timezone": "Asia/Kolkata",
      },
    });
    expect(extractGeoInfo(req)).toEqual({
      country: "IN",
      region: "Karnataka",
      city: "Bengaluru",
      timezone: "Asia/Kolkata",
    });
  });

  it("ignores XX placeholder country header", () => {
    const req = new Request("https://buildicy.com/api/track", {
      headers: { "cf-ipcountry": "XX" },
    });
    expect(extractGeoInfo(req).country).toBeNull();
  });

  it("hashes visitors deterministically per day and differently across days", async () => {
    const h1 = await hashVisitor("1.2.3.4", "Mozilla/5.0", "2026-12-23");
    const h2 = await hashVisitor("1.2.3.4", "Mozilla/5.0", "2026-12-23");
    const h3 = await hashVisitor("1.2.3.4", "Mozilla/5.0", "2026-12-24");
    expect(h1).toBe(h2);
    expect(h1).not.toBe(h3);
    expect(h1).toHaveLength(24);
  });

  it("detects bots and parses device/browser", () => {
    expect(isBotUserAgent("Googlebot/2.1 (+http://www.google.com/bot.html)")).toBe(
      true,
    );
    expect(isBotUserAgent("Mozilla/5.0 (Windows NT 10.0) Chrome/120.0")).toBe(
      false,
    );
    expect(parseDeviceType("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)")).toBe(
      "mobile",
    );
    expect(parseDeviceType("Mozilla/5.0 (iPad; CPU OS 17_0)")).toBe("tablet");
    expect(parseBrowser("Mozilla/5.0 Edg/120.0 Chrome/120.0")).toBe("Edge");
    expect(parseBrowser("Mozilla/5.0 Chrome/120.0 Safari/537.36")).toBe("Chrome");
  });

  it("normalizes paths and strips same-origin referrers", () => {
    expect(normalizePath("/contact/?foo=bar#top")).toBe("/contact");
    expect(normalizePath("founders")).toBe("/founders");
    expect(
      extractReferrerHost("https://buildicy.com/work", "https://buildicy.com"),
    ).toBeNull();
    expect(
      extractReferrerHost("https://www.google.com/search?q=buildicy", "https://buildicy.com"),
    ).toBe("google.com");
  });

  it("neutralizes formula injection in CSV export", () => {
    expect(escapeCsvCell("=SUM(A1:A2)")).toBe("'=SUM(A1:A2)");
    expect(escapeCsvCell('Hello, "world"')).toBe('"Hello, ""world"""');
  });
});
