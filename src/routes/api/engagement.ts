import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { jsonResponse, saveEngagement } from "../../lib/analytics-server";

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
  scoreBreakdown: z.record(z.number()),
});

export const Route = createFileRoute("/api/engagement")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json().catch(() => null);
          const parsed = engagementSchema.safeParse(body);
          if (!parsed.success) {
            return jsonResponse({ ok: false, error: "Invalid payload." }, 400);
          }
          await saveEngagement(parsed.data);
          return jsonResponse({ ok: true }, 200);
        } catch {
          return jsonResponse({ ok: false, error: "Server error." }, 500);
        }
      },
    },
  },
});
