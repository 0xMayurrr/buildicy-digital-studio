import { createFileRoute } from "@tanstack/react-router";
import { getChristmasMode, jsonResponse } from "../../lib/analytics-server";

export const Route = createFileRoute("/api/theme")({
  server: {
    handlers: {
      GET: async () => {
        const state = await getChristmasMode();
        return jsonResponse({ ok: true, ...state });
      },
    },
  },
});
