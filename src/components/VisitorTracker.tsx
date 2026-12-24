import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { captureFirstTouchAttribution } from "../lib/analytics-client";

export function VisitorTracker() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api")) {
      return;
    }
    if (lastTrackedPathRef.current === pathname) return;
    lastTrackedPathRef.current = pathname;

    const attribution = captureFirstTouchAttribution();
    const params = new URLSearchParams(window.location.search);

    const payload = JSON.stringify({
      path: pathname,
      title: document.title,
      referrer: document.referrer || attribution.referrer || undefined,
      utmSource: params.get("utm_source") || attribution.utmSource || undefined,
      utmMedium: params.get("utm_medium") || attribution.utmMedium || undefined,
      utmCampaign:
        params.get("utm_campaign") || attribution.utmCampaign || undefined,
      screenWidth: window.innerWidth,
    });

    if (typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      const sent = navigator.sendBeacon("/api/track", blob);
      if (sent) return;
    }

    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Never break navigation if analytics logging fails.
    });
  }, [pathname]);

  return null;
}
