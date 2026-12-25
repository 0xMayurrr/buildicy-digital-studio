import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import {
  extractClientIp,
  jsonResponse,
  saveEngagement,
} from "../../lib/analytics-server";
import { checkRateLimit, isPayloadTooLarge } from "../../lib/security";

const clickSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  path: z.string().max(512),
  tag: z.string().max(32),
  text: z.string().max(40),
  ts: z.number().min(0),
});

const engagementSchema = z.object({
  visitorId: z.string().max(64),
  path: z.string().min(1).max(512),
  timeOnPageMs: z.number().min(0).max(3_600_000),
  maxScrollPct: z.number().min(0).max(100),
  clicks: z.array(clickSchema).max(100),
  score: z.number().min(0).max(100),
  scoreBreakdown: z.record(z.string(), z.number()),
});

export const Route = createFileRoute("/api/engagement")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          if (isPayloadTooLarge(request, 65_536)) {
            return jsonResponse({ ok: false, error: "Payload too large." }, 413);
          }

          const ip = extractClientIp(request);
          const rl = checkRateLimit(`eng:${ip}`, 60, 60_000);
          if (!rl.allowed) {
            return jsonResponse(
              { ok: false, error: "Rate limit exceeded." },
              429,
              { "retry-after": String(rl.retryAfterSec) },
            );
          }

          const body = await request.json().catch(() => null);
          const parsed = engagementSchema.safeParse(body);
          if (!parsed.success) {
            return jsonResponse({ ok: false, error: "Invalid payload." }, 400);
          }
          await saveEngagement({
            visitor_id: parsed.data.visitorId,
            path: parsed.data.path,
            time_on_page_ms: parsed.data.timeOnPageMs,
            max_scroll_pct: parsed.data.maxScrollPct,
            clicks: parsed.data.clicks,
            score: parsed.data.score,
            score_breakdown: parsed.data.scoreBreakdown,
          });
          return jsonResponse({ ok: true }, 200);
        } catch {
          return jsonResponse({ ok: false, error: "Server error." }, 500);
        }
      },
    },
  },
});
