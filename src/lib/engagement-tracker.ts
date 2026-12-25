// Engagement tracker — time on page, scroll depth, clicks, lead scoring

export type ClickEvent = {
  x: number; // % of viewport width
  y: number; // % of viewport height
  path: string;
  tag: string;
  text: string;
  ts: number;
};

export type EngagementPayload = {
  visitorId: string;
  path: string;
  timeOnPageMs: number;
  maxScrollPct: number;
  clicks: ClickEvent[];
  score: number;
  scoreBreakdown: Record<string, number>;
};

const VISITOR_ID_KEY = "buildicy_vid";

export function getVisitorId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const existing = localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;
    const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(VISITOR_ID_KEY, id);
    return id;
  } catch {
    return "unknown";
  }
}

// Score weights per page — high-intent pages score more
const PAGE_WEIGHTS: Record<string, number> = {
  "/verticals/ai-growth-systems": 30,
  "/verticals/custom-software": 25,
  "/verticals/dedicated-teams": 25,
  "/verticals/edutech": 20,
  "/verticals/entro": 30,
  "/contact": 40,
  "/about": 10,
  "/founders": 10,
  "/work": 15,
  "/what-we-build": 20,
  "/": 5,
};

export function computeLeadScore(
  path: string,
  timeOnPageMs: number,
  maxScrollPct: number,
  clickCount: number,
): { score: number; breakdown: Record<string, number> } {
  const breakdown: Record<string, number> = {};

  // Page intent score
  const pageScore = PAGE_WEIGHTS[path] ?? 5;
  breakdown["page"] = pageScore;

  // Time on page: 0–30 pts (30s = 10pts, 2min = 20pts, 5min+ = 30pts)
  const mins = timeOnPageMs / 60000;
  const timeScore = Math.min(30, Math.round(mins * 10));
  breakdown["time"] = timeScore;

  // Scroll depth: 0–20 pts
  const scrollScore = Math.round((maxScrollPct / 100) * 20);
  breakdown["scroll"] = scrollScore;

  // Clicks: 0–10 pts (2pts per click, max 10)
  const clickScore = Math.min(10, clickCount * 2);
  breakdown["clicks"] = clickScore;

  const total = Math.min(100, pageScore + timeScore + scrollScore + clickScore);
  return { score: total, breakdown };
}

export function scoreTier(score: number): "cold" | "warm" | "hot" {
  if (score >= 60) return "hot";
  if (score >= 30) return "warm";
  return "cold";
}

export function createEngagementSession(path: string) {
  const startTime = Date.now();
  let maxScrollPct = 0;
  const clicks: ClickEvent[] = [];
  let destroyed = false;

  const onScroll = () => {
    const scrolled = window.scrollY + window.innerHeight;
    const total = document.documentElement.scrollHeight;
    const pct = Math.round((scrolled / total) * 100);
    if (pct > maxScrollPct) maxScrollPct = pct;
  };

  const onClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    clicks.push({
      x: Math.round((e.clientX / window.innerWidth) * 100),
      y: Math.round((e.clientY / window.innerHeight) * 100),
      path,
      tag: target.tagName?.toLowerCase() ?? "unknown",
      text: (target.innerText ?? "").slice(0, 40).trim(),
      ts: Date.now() - startTime,
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("click", onClick, { passive: true });

  const flush = (): EngagementPayload | null => {
    if (destroyed) return null;
    destroyed = true;
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("click", onClick);

    const timeOnPageMs = Date.now() - startTime;
    // Only send if visitor spent at least 3 seconds
    if (timeOnPageMs < 3000) return null;

    const { score, breakdown } = computeLeadScore(
      path,
      timeOnPageMs,
      maxScrollPct,
      clicks.length,
    );

    return {
      visitorId: getVisitorId(),
      path,
      timeOnPageMs,
      maxScrollPct,
      clicks: clicks.slice(0, 100), // cap at 100 clicks
      score,
      scoreBreakdown: breakdown,
    };
  };

  return { flush };
}
