import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { createEngagementSession } from "../lib/engagement-tracker";

export function EngagementTracker() {
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  const sessionRef = useRef<ReturnType<typeof createEngagementSession> | null>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/api")
    ) return;

    // Flush previous page session before starting new one
    const prev = sessionRef.current;
    if (prev) {
      const payload = prev.flush();
      if (payload) sendEngagement(payload);
    }

    sessionRef.current = createEngagementSession(pathname);

    // Flush on page unload
    const onUnload = () => {
      const payload = sessionRef.current?.flush();
      if (!payload) return;
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      navigator.sendBeacon("/api/engagement", blob);
    };

    window.addEventListener("pagehide", onUnload);
    window.addEventListener("beforeunload", onUnload);

    return () => {
      window.removeEventListener("pagehide", onUnload);
      window.removeEventListener("beforeunload", onUnload);
    };
  }, [pathname]);

  return null;
}

function sendEngagement(payload: object) {
  const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
  if (navigator.sendBeacon("/api/engagement", blob)) return;
  void fetch("/api/engagement", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {});
}
