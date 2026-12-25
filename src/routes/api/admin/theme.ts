import { createFileRoute } from "@tanstack/react-router";
import {
  checkAdminAuth,
  extractClientIp,
  jsonResponse,
  setChristmasMode,
  themePayloadSchema,
} from "../../../lib/analytics-server";
import { checkRateLimit, isPayloadTooLarge } from "../../../lib/security";

export const Route = createFileRoute("/api/admin/theme")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (isPayloadTooLarge(request, 4_096)) {
          return jsonResponse({ ok: false, error: "Payload too large." }, 413);
        }

        const ip = extractClientIp(request);
        const rl = checkRateLimit(`admin-theme:${ip}`, 20, 60_000);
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
