import { createFileRoute } from "@tanstack/react-router";
import {
  checkAdminAuth,
  extractClientIp,
  getAdminStats,
  jsonResponse,
} from "../../../lib/analytics-server";
import { checkRateLimit } from "../../../lib/security";

export const Route = createFileRoute("/api/admin/stats")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const ip = extractClientIp(request);
        const rl = checkRateLimit(`admin-stats:${ip}`, 30, 60_000);
        if (!rl.allowed) {
          return jsonResponse(
            { ok: false, error: "Too many requests. Try again shortly." },
            429,
            { "retry-after": String(rl.retryAfterSec) },
          );
        }

        const auth = checkAdminAuth(request);
        if (!auth.ok) {
          return jsonResponse(
            {
              ok: false,
              requiresKey: auth.requiresKey,
              error: auth.reason ?? "Unauthorized.",
            },
            401,
          );
        }

        const url = new URL(request.url);
        const daysParam = Number(url.searchParams.get("days") ?? "14");

        try {
          const stats = await getAdminStats(daysParam);
          return jsonResponse({
            ok: true,
            requiresKey: auth.requiresKey,
            ...stats,
          });
        } catch (error) {
          const msg = error instanceof Error ? error.message : String(error);
          console.error("[api/admin/stats] failed to load stats:", msg);
          return jsonResponse(
            { ok: false, error: `Failed to load analytics data: ${msg.slice(0, 200)}` },
            500,
          );
        }
      },
    },
  },
});
