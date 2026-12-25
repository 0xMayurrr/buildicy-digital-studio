import { createFileRoute } from "@tanstack/react-router";
import {
  extractClientIp,
  extractGeoInfo,
  extractReferrerHost,
  getUtcDateString,
  hashVisitor,
  isBotUserAgent,
  jsonResponse,
  normalizePath,
  parseBrowser,
  parseDeviceType,
  savePageView,
  trackPayloadSchema,
} from "../../lib/analytics-server";
import { checkRateLimit, isPayloadTooLarge } from "../../lib/security";

export const Route = createFileRoute("/api/track")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const userAgent = request.headers.get("user-agent") ?? "";
        if (isBotUserAgent(userAgent)) {
          return jsonResponse({ ok: true, ignored: "bot" });
        }

        if (isPayloadTooLarge(request, 16_384)) {
          return jsonResponse({ ok: false, error: "Payload too large." }, 413);
        }

        const ip = extractClientIp(request);
        const rl = checkRateLimit(`track:${ip}`, 90, 60_000);
        if (!rl.allowed) {
          return jsonResponse(
            { ok: false, error: "Rate limit exceeded." },
            429,
            { "retry-after": String(rl.retryAfterSec) },
          );
        }

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return jsonResponse({ ok: false, error: "Invalid JSON body." }, 400);
        }

        const parsed = trackPayloadSchema.safeParse(body);
        if (!parsed.success) {
          return jsonResponse(
            { ok: false, error: "Invalid tracking payload." },
            400,
          );
        }

        const path = normalizePath(parsed.data.path);
        if (path.startsWith("/admin") || path.startsWith("/api")) {
          return jsonResponse({ ok: true, ignored: "internal_route" });
        }

        const visitDate = getUtcDateString();
        const geo = extractGeoInfo(request);
        const origin = new URL(request.url).origin;

        try {
          const visitorHash = await hashVisitor(ip, userAgent, visitDate);
          const storageMode = await savePageView({
            visit_date: visitDate,
            visitor_hash: visitorHash,
            path,
            title: parsed.data.title?.trim() || null,
            country: geo.country,
            region: geo.region,
            city: geo.city,
            timezone: geo.timezone,
            referrer_host: extractReferrerHost(parsed.data.referrer, origin),
            device_type: parseDeviceType(userAgent, parsed.data.screenWidth),
            browser: parseBrowser(userAgent),
            utm_source: parsed.data.utmSource?.trim() || null,
            utm_medium: parsed.data.utmMedium?.trim() || null,
            utm_campaign: parsed.data.utmCampaign?.trim() || null,
          });

          return jsonResponse({ ok: true, storageMode });
        } catch (error) {
          console.error("[api/track] failed to store page view:", error);
          return jsonResponse(
            { ok: false, error: "Failed to record page view." },
            500,
          );
        }
      },
    },
  },
});
