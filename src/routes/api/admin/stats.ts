import { createFileRoute } from "@tanstack/react-router";
import {
  checkAdminAuth,
  getAdminStats,
  jsonResponse,
} from "../../../lib/analytics-server";

export const Route = createFileRoute("/api/admin/stats")({
  server: {
    handlers: {
      GET: async ({ request }) => {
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
          console.error("[api/admin/stats] failed to load stats:", error);
          return jsonResponse(
            { ok: false, error: "Failed to load analytics data." },
            500,
          );
        }
      },
    },
  },
});
