import { createFileRoute } from "@tanstack/react-router";
import {
  checkAdminAuth,
  jsonResponse,
  setChristmasMode,
  themePayloadSchema,
} from "../../../lib/analytics-server";

export const Route = createFileRoute("/api/admin/theme")({
  server: {
    handlers: {
      POST: async ({ request }) => {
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

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return jsonResponse({ ok: false, error: "Invalid JSON body." }, 400);
        }

        const parsed = themePayloadSchema.safeParse(body);
        if (!parsed.success) {
          return jsonResponse(
            { ok: false, error: "Expected { christmasMode: boolean }." },
            400,
          );
        }

        const state = await setChristmasMode(parsed.data.christmasMode);
        return jsonResponse({ ok: true, ...state });
      },
    },
  },
});
