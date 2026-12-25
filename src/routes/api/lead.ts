import { createFileRoute } from "@tanstack/react-router";
import { SITE_META } from "../../data/buildicy";
import {
  extractClientIp,
  extractGeoInfo,
  extractReferrerHost,
  getEnv,
  jsonResponse,
  leadPayloadSchema,
  normalizePath,
  saveLead,
} from "../../lib/analytics-server";
import { checkRateLimit, isPayloadTooLarge } from "../../lib/security";

async function sendEmailNotification(payload: {
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  location: string;
  category: string;
  message: string;
  sourcePath: string | null;
  utmSource: string | null;
}): Promise<boolean> {
  if (getEnv("FORMSUBMIT_ENABLED") === "false") return false;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${SITE_META.emailGeneral}`,
      {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          phone: payload.phone ?? "Not provided",
          company: payload.company ?? "Not provided",
          location: payload.location,
          category: payload.category,
          source_page: payload.sourcePath ?? "/contact",
          utm_source: payload.utmSource ?? "Direct",
          message: payload.message,
          _subject: `[${payload.category}] Enquiry from ${payload.name}`,
          _replyto: payload.email,
          _template: "table",
        }),
      },
    );

    const data = (await response.json().catch(() => null)) as {
      success?: string | boolean;
    } | null;

    return response.ok && data?.success !== "false" && data?.success !== false;
  } catch {
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}

export const Route = createFileRoute("/api/lead")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (isPayloadTooLarge(request, 32_768)) {
          return jsonResponse({ ok: false, error: "Payload too large." }, 413);
        }

        const ip = extractClientIp(request);
        const rl = checkRateLimit(`lead:${ip}`, 10, 600_000);
        if (!rl.allowed) {
          return jsonResponse(
            {
              ok: false,
              error: "Too many enquiries sent. Please wait a few minutes and try again.",
            },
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

        const parsed = leadPayloadSchema.safeParse(body);
        if (!parsed.success) {
          const firstIssue = parsed.error.issues[0]?.message ?? "Invalid form input.";
          return jsonResponse({ ok: false, error: firstIssue }, 400);
        }

        const geo = extractGeoInfo(request);
        const origin = new URL(request.url).origin;
        const category = parsed.data.category || "Buildicy Enquiry";
        const phone = parsed.data.phone || null;
        const company = parsed.data.company || null;
        const city = parsed.data.city || null;
        const country = parsed.data.country || null;
        const sourcePath = parsed.data.sourcePath
          ? normalizePath(parsed.data.sourcePath)
          : "/contact";
        const referrerHost = extractReferrerHost(parsed.data.referrer, origin);

        try {
          const { storageMode, lead } = await saveLead({
            name: parsed.data.name,
            email: parsed.data.email,
            phone,
            company,
            city,
            country,
            geo_country: geo.country,
            geo_region: geo.region,
            geo_city: geo.city,
            category,
            message: parsed.data.message,
            source_path: sourcePath,
            referrer_host: referrerHost,
            utm_source: parsed.data.utmSource?.trim() || null,
            utm_medium: parsed.data.utmMedium?.trim() || null,
            utm_campaign: parsed.data.utmCampaign?.trim() || null,
          });

          const locationSummary =
            [city, country].filter(Boolean).join(", ") ||
            [geo.city, geo.region, geo.country].filter(Boolean).join(", ") ||
            "Unknown";

          const emailSent = await sendEmailNotification({
            name: lead.name,
            email: lead.email,
            phone: lead.phone,
            company: lead.company,
            location: locationSummary,
            category: lead.category,
            message: lead.message,
            sourcePath: lead.source_path,
            utmSource: lead.utm_source,
          });

          return jsonResponse(
            {
              ok: true,
              id: lead.id,
              storageMode,
              emailSent,
            },
            201,
          );
        } catch (error) {
          console.error("[api/lead] failed to store lead:", error);
          return jsonResponse(
            {
              ok: false,
              error: `Could not save your enquiry right now. Please email ${SITE_META.emailGeneral} directly.`,
            },
            500,
          );
        }
      },
    },
  },
});
