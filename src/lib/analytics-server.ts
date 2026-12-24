import { z } from "zod";

export const trackPayloadSchema = z.object({
  path: z.string().min(1).max(512),
  title: z.string().max(256).optional(),
  referrer: z.string().max(1024).optional(),
  utmSource: z.string().max(128).optional(),
  utmMedium: z.string().max(128).optional(),
  utmCampaign: z.string().max(128).optional(),
  screenWidth: z.number().int().min(0).max(20000).optional(),
});

export const leadPayloadSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(160),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(160).optional(),
  city: z.string().trim().max(120).optional(),
  country: z.string().trim().max(120).optional(),
  category: z.string().trim().max(120).optional(),
  message: z.string().trim().min(1, "Please share a brief message.").max(4000),
  sourcePath: z.string().max(512).optional(),
  referrer: z.string().max(1024).optional(),
  utmSource: z.string().max(128).optional(),
  utmMedium: z.string().max(128).optional(),
  utmCampaign: z.string().max(128).optional(),
});

export type PageViewRecord = {
  id: string;
  created_at: string;
  visit_date: string;
  visitor_hash: string;
  path: string;
  title: string | null;
  country: string | null;
  region: string | null;
  city: string | null;
  timezone: string | null;
  referrer_host: string | null;
  device_type: "mobile" | "tablet" | "desktop" | "unknown";
  browser: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
};

export type LeadRecord = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  city: string | null;
  country: string | null;
  geo_country: string | null;
  geo_region: string | null;
  geo_city: string | null;
  category: string;
  message: string;
  source_path: string | null;
  referrer_host: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
};

export type GeoInfo = {
  country: string | null;
  region: string | null;
  city: string | null;
  timezone: string | null;
};

export type StorageMode = "supabase" | "memory" | "unconfigured";

export type DailyStat = {
  date: string;
  views: number;
  uniqueVisitors: number;
};

export type BreakdownItem = {
  label: string;
  count: number;
};

export type ClickEvent = {
  x: number;
  y: number;
  path: string;
  tag: string;
  text: string;
  ts: number;
};

export type EngagementRecord = {
  id: string;
  created_at: string;
  visitor_id: string;
  path: string;
  time_on_page_ms: number;
  max_scroll_pct: number;
  clicks: ClickEvent[];
  score: number;
  score_breakdown: Record<string, number>;
};

export type LeadScoreEntry = {
  visitorId: string;
  totalScore: number;
  tier: "hot" | "warm" | "cold";
  pagesVisited: string[];
  totalTimeMs: number;
  lastSeen: string;
};

export type AdminStatsResponse = {
  storageMode: StorageMode;
  days: number;
  summary: {
    totalViews: number;
    uniqueVisitors: number;
    todayViews: number;
    todayUniqueVisitors: number;
    totalLeads: number;
    recentLeadsCount: number;
  };
  daily: DailyStat[];
  topPages: BreakdownItem[];
  topLocations: BreakdownItem[];
  topReferrers: BreakdownItem[];
  devices: BreakdownItem[];
  leads: LeadRecord[];
  leadScores: LeadScoreEntry[];
  heatmapClicks: ClickEvent[];
  heatmapPath: string;
};

type MemoryStore = {
  pageViews: PageViewRecord[];
  leads: LeadRecord[];
  engagements: EngagementRecord[];
};

const MEMORY_MAX_ROWS = 5000;
const GLOBAL_STORE_KEY = "__buildicy_analytics_memory_store__";

function getMemoryStore(): MemoryStore {
  const g = globalThis as Record<string, unknown>;
  const existing = g[GLOBAL_STORE_KEY] as MemoryStore | undefined;
  if (existing) return existing;
  const created: MemoryStore = { pageViews: [], leads: [], engagements: [] };
  g[GLOBAL_STORE_KEY] = created;
  return created;
}

export function getEnv(key: string): string | undefined {
  if (typeof process !== "undefined" && process.env) {
    const value = process.env[key];
    if (typeof value === "string" && value.length > 0) return value;
  }
  const g = globalThis as Record<string, unknown>;
  const direct = g[key];
  if (typeof direct === "string" && direct.length > 0) return direct;
  return undefined;
}

export function isProductionEnv(): boolean {
  return getEnv("NODE_ENV") === "production";
}

function getSupabaseConfig(): { url: string; serviceKey: string } | null {
  const url = getEnv("SUPABASE_URL")?.replace(/\/+$/, "");
  const serviceKey = getEnv("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return null;
  return { url, serviceKey };
}

export function getStorageMode(): StorageMode {
  if (getSupabaseConfig()) return "supabase";
  if (isProductionEnv()) return "unconfigured";
  return "memory";
}

const BOT_PATTERN =
  /bot|crawler|spider|slurp|mediapartners|facebookexternalhit|linkedinbot|twitterbot|whatsapp|telegrambot|pingdom|uptimerobot|headlesschrome|lighthouse|preview/i;

export function isBotUserAgent(userAgent: string): boolean {
  if (!userAgent) return false;
  return BOT_PATTERN.test(userAgent);
}

export function extractClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0];
    if (first) return first.trim();
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  return "unknown";
}

export function extractGeoInfo(request: Request): GeoInfo {
  const cf = (request as Request & { cf?: Record<string, unknown> }).cf;

  const strHeader = (name: string): string | null => {
    const value = request.headers.get(name)?.trim();
    if (!value) return null;
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  };

  const strCf = (key: string): string | null => {
    const value = cf?.[key];
    return typeof value === "string" && value.trim().length > 0
      ? value.trim()
      : null;
  };

  const country =
    strHeader("cf-ipcountry") ??
    strHeader("x-vercel-ip-country") ??
    strCf("country");
  const region =
    strHeader("cf-region") ??
    strHeader("x-vercel-ip-country-region") ??
    strCf("region");
  const city =
    strHeader("cf-ipcity") ?? strHeader("x-vercel-ip-city") ?? strCf("city");
  const timezone = strHeader("cf-timezone") ?? strCf("timezone");

  return {
    country: country && country !== "XX" ? country : null,
    region,
    city,
    timezone,
  };
}

export function parseDeviceType(
  userAgent: string,
  screenWidth?: number,
): PageViewRecord["device_type"] {
  if (/ipad|tablet|playbook|silk/i.test(userAgent)) return "tablet";
  if (/mobile|iphone|ipod|android.*mobile|blackberry|iemobile/i.test(userAgent)) {
    return "mobile";
  }
  if (/android/i.test(userAgent)) return "tablet";
  if (typeof screenWidth === "number" && screenWidth > 0) {
    if (screenWidth < 768) return "mobile";
    if (screenWidth < 1024) return "tablet";
    return "desktop";
  }
  if (userAgent.length > 0) return "desktop";
  return "unknown";
}

export function parseBrowser(userAgent: string): string {
  if (/edg\//i.test(userAgent)) return "Edge";
  if (/opr\/|opera/i.test(userAgent)) return "Opera";
  if (/chrome|crios/i.test(userAgent)) return "Chrome";
  if (/firefox|fxios/i.test(userAgent)) return "Firefox";
  if (/safari/i.test(userAgent)) return "Safari";
  return "Other";
}

export function extractReferrerHost(
  referrer: string | undefined,
  requestOrigin: string,
): string | null {
  if (!referrer) return null;
  try {
    const parsed = new URL(referrer);
    const originHost = new URL(requestOrigin).hostname;
    if (parsed.hostname === originHost) return null;
    return parsed.hostname.replace(/^www\./i, "");
  } catch {
    return null;
  }
}

export function normalizePath(rawPath: string): string {
  const withoutQuery = rawPath.split("?")[0]?.split("#")[0] ?? "/";
  const trimmed = withoutQuery.trim();
  if (!trimmed.startsWith("/")) return `/${trimmed}`;
  if (trimmed.length > 1 && trimmed.endsWith("/")) {
    return trimmed.slice(0, -1);
  }
  return trimmed;
}

export function getUtcDateString(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export async function hashVisitor(
  ip: string,
  userAgent: string,
  visitDate: string,
): Promise<string> {
  const salt = getEnv("ANALYTICS_HASH_SALT") ?? "buildicy-default-salt-change-me";
  const input = `${visitDate}|${ip}|${userAgent}|${salt}`;
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function generateId(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

async function supabaseRequest<T>(
  path: string,
  init: RequestInit,
): Promise<T> {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error("Supabase environment variables are not configured.");
  }
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: config.serviceKey,
      Authorization: `Bearer ${config.serviceKey}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Supabase request failed (${response.status}): ${errorText.slice(0, 300)}`,
    );
  }
  if (response.status === 204) return undefined as T;
  const text = await response.text();
  if (!text) return undefined as T;
  return JSON.parse(text) as T;
}

export async function saveEngagement(
  record: Omit<EngagementRecord, "id" | "created_at">,
): Promise<void> {
  const mode = getStorageMode();
  if (mode === "supabase") {
    await supabaseRequest<unknown>("engagements", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        visitor_id: record.visitor_id,
        path: record.path,
        time_on_page_ms: record.time_on_page_ms,
        max_scroll_pct: record.max_scroll_pct,
        clicks: record.clicks,
        score: record.score,
        score_breakdown: record.score_breakdown,
      }),
    }).catch(() => undefined);
    return;
  }
  if (mode === "memory") {
    const store = getMemoryStore();
    store.engagements.unshift({
      ...record,
      id: generateId(),
      created_at: new Date().toISOString(),
    });
    if (store.engagements.length > MEMORY_MAX_ROWS) {
      store.engagements.length = MEMORY_MAX_ROWS;
    }
  }
}

export async function savePageView(record: Omit<PageViewRecord, "id" | "created_at">): Promise<StorageMode> {
  const mode = getStorageMode();
  if (mode === "supabase") {
    await supabaseRequest<unknown>("page_views", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(record),
    });
    return "supabase";
  }

  if (mode === "memory") {
    const store = getMemoryStore();
    store.pageViews.push({
      ...record,
      id: generateId(),
      created_at: new Date().toISOString(),
    });
    if (store.pageViews.length > MEMORY_MAX_ROWS) {
      store.pageViews.splice(0, store.pageViews.length - MEMORY_MAX_ROWS);
    }
    return "memory";
  }

  return "unconfigured";
}

export async function saveLead(
  record: Omit<LeadRecord, "id" | "created_at">,
): Promise<{ storageMode: StorageMode; lead: LeadRecord }> {
  const createdAt = new Date().toISOString();
  const mode = getStorageMode();

  if (mode === "supabase") {
    const rows = await supabaseRequest<LeadRecord[]>("leads", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(record),
    });
    const inserted = rows[0] ?? { ...record, id: generateId(), created_at: createdAt };
    return { storageMode: "supabase", lead: inserted };
  }

  const fallbackLead: LeadRecord = {
    ...record,
    id: generateId(),
    created_at: createdAt,
  };

  if (mode === "memory") {
    const store = getMemoryStore();
    store.leads.unshift(fallbackLead);
    if (store.leads.length > MEMORY_MAX_ROWS) {
      store.leads.length = MEMORY_MAX_ROWS;
    }
    return { storageMode: "memory", lead: fallbackLead };
  }

  return { storageMode: "unconfigured", lead: fallbackLead };
}

function buildDateWindow(days: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(
      Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i),
    );
    dates.push(getUtcDateString(d));
  }
  return dates;
}

function topBreakdown(
  values: Array<string | null | undefined>,
  fallbackLabel: string,
  limit = 8,
): BreakdownItem[] {
  const counts = new Map<string, number>();
  for (const raw of values) {
    const label = raw && raw.trim().length > 0 ? raw.trim() : fallbackLabel;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export async function getAdminStats(daysInput: number): Promise<AdminStatsResponse> {
  const days = Math.min(Math.max(Math.round(daysInput) || 14, 1), 90);
  const dateWindow = buildDateWindow(days);
  const startDate = dateWindow[0] ?? getUtcDateString();
  const today = getUtcDateString();
  const mode = getStorageMode();

  let pageViews: PageViewRecord[] = [];
  let leads: LeadRecord[] = [];
  let engagements: EngagementRecord[] = [];

  if (mode === "supabase") {
    const pvQuery = new URLSearchParams({
      select:
        "id,created_at,visit_date,visitor_hash,path,title,country,region,city,timezone,referrer_host,device_type,browser,utm_source,utm_medium,utm_campaign",
      visit_date: `gte.${startDate}`,
      order: "created_at.desc",
      limit: "10000",
    });
    const leadsQuery = new URLSearchParams({
      select:
        "id,created_at,name,email,phone,company,city,country,geo_country,geo_region,geo_city,category,message,source_path,referrer_host,utm_source,utm_medium,utm_campaign",
      order: "created_at.desc",
      limit: "200",
    });
    const engQuery = new URLSearchParams({
      select: "id,created_at,visitor_id,path,time_on_page_ms,max_scroll_pct,clicks,score,score_breakdown",
      order: "created_at.desc",
      limit: "2000",
    });

    const [pvRows, leadRows, engRows] = await Promise.all([
      supabaseRequest<PageViewRecord[]>(`page_views?${pvQuery.toString()}`, { method: "GET" }).catch((e) => { console.error("[stats] page_views query failed:", e); return [] as PageViewRecord[]; }),
      supabaseRequest<LeadRecord[]>(`leads?${leadsQuery.toString()}`, { method: "GET" }).catch((e) => { console.error("[stats] leads query failed:", e); return [] as LeadRecord[]; }),
      supabaseRequest<EngagementRecord[]>(`engagements?${engQuery.toString()}`, { method: "GET" }).catch((e) => { console.error("[stats] engagements query failed:", e); return [] as EngagementRecord[]; }),
    ]);
    pageViews = pvRows;
    leads = leadRows;
    engagements = engRows;
  } else if (mode === "memory") {
    const store = getMemoryStore();
    pageViews = store.pageViews.filter((pv) => pv.visit_date >= startDate);
    leads = store.leads;
    engagements = store.engagements;
  }

  const dailyBuckets = new Map<
    string,
    { views: number; visitors: Set<string> }
  >();
  for (const date of dateWindow) {
    dailyBuckets.set(date, { views: 0, visitors: new Set() });
  }

  const allUniqueVisitors = new Set<string>();
  const todayUniqueVisitors = new Set<string>();
  let todayViews = 0;

  for (const pv of pageViews) {
    allUniqueVisitors.add(pv.visitor_hash);
    if (pv.visit_date === today) {
      todayViews += 1;
      todayUniqueVisitors.add(pv.visitor_hash);
    }
    const bucket = dailyBuckets.get(pv.visit_date);
    if (bucket) {
      bucket.views += 1;
      bucket.visitors.add(pv.visitor_hash);
    }
  }

  const daily: DailyStat[] = dateWindow.map((date) => {
    const bucket = dailyBuckets.get(date);
    return {
      date,
      views: bucket?.views ?? 0,
      uniqueVisitors: bucket?.visitors.size ?? 0,
    };
  });

  const recentLeadsCount = leads.filter(
    (lead) => lead.created_at.slice(0, 10) >= startDate,
  ).length;

  const locationLabels = pageViews.map((pv) => {
    if (pv.city && pv.country) return `${pv.city}, ${pv.country}`;
    if (pv.country) return pv.country;
    return "Local / Unknown";
  });

  // Lead scoring — aggregate per visitor
  const visitorEngagement = new Map<string, { totalScore: number; pages: string[]; totalTimeMs: number; lastSeen: string }>();
  for (const eng of engagements) {
    const existing = visitorEngagement.get(eng.visitor_id);
    if (existing) {
      existing.totalScore = Math.min(100, existing.totalScore + eng.score);
      if (!existing.pages.includes(eng.path)) existing.pages.push(eng.path);
      existing.totalTimeMs += eng.time_on_page_ms;
      if (eng.created_at > existing.lastSeen) existing.lastSeen = eng.created_at;
    } else {
      visitorEngagement.set(eng.visitor_id, {
        totalScore: eng.score,
        pages: [eng.path],
        totalTimeMs: eng.time_on_page_ms,
        lastSeen: eng.created_at,
      });
    }
  }

  const leadScores: LeadScoreEntry[] = Array.from(visitorEngagement.entries())
    .map(([visitorId, data]) => ({
      visitorId,
      totalScore: data.totalScore,
      tier: data.totalScore >= 60 ? "hot" : data.totalScore >= 30 ? "warm" : "cold",
      pagesVisited: data.pages,
      totalTimeMs: data.totalTimeMs,
      lastSeen: data.lastSeen,
    } as LeadScoreEntry))
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, 50);

  // Heatmap — top page by engagement clicks
  const topEngagedPath = engagements.length > 0
    ? (topBreakdown(engagements.map((e) => e.path), "/", 1)[0]?.label ?? "/")
    : "/";
  const heatmapClicks = engagements
    .filter((e) => e.path === topEngagedPath)
    .flatMap((e) => e.clicks)
    .slice(0, 500);

  return {
    storageMode: mode,
    days,
    summary: {
      totalViews: pageViews.length,
      uniqueVisitors: allUniqueVisitors.size,
      todayViews,
      todayUniqueVisitors: todayUniqueVisitors.size,
      totalLeads: leads.length,
      recentLeadsCount,
    },
    daily,
    topPages: topBreakdown(pageViews.map((pv) => pv.path), "/", 8),
    topLocations: topBreakdown(locationLabels, "Local / Unknown", 8),
    topReferrers: topBreakdown(pageViews.map((pv) => pv.referrer_host ?? pv.utm_source), "Direct", 8),
    devices: topBreakdown(pageViews.map((pv) => pv.device_type), "unknown", 5),
    leads,
    leadScores,
    heatmapClicks,
    heatmapPath: topEngagedPath,
  };
}

function constantTimeEquals(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let mismatch = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    const ca = i < a.length ? a.charCodeAt(i) : 0;
    const cb = i < b.length ? b.charCodeAt(i) : 0;
    mismatch |= ca ^ cb;
  }
  return mismatch === 0;
}

export function checkAdminAuth(request: Request): {
  ok: boolean;
  requiresKey: boolean;
  reason?: string;
} {
  const expected = getEnv("ADMIN_DASHBOARD_KEY");
  if (!expected) {
    if (isProductionEnv()) {
      return {
        ok: false,
        requiresKey: true,
        reason: "ADMIN_DASHBOARD_KEY is not configured on the server.",
      };
    }
    return { ok: true, requiresKey: false };
  }

  const provided = request.headers.get("x-admin-key") ?? "";
  if (!provided || !constantTimeEquals(provided, expected)) {
    return {
      ok: false,
      requiresKey: true,
      reason: "Invalid or missing admin dashboard key.",
    };
  }

  return { ok: true, requiresKey: true };
}

export function jsonResponse(
  data: unknown,
  status = 200,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

// --- Site settings (Christmas mode toggle) ---
export const themePayloadSchema = z.object({
  christmasMode: z.boolean(),
});

const GLOBAL_THEME_KEY = "__buildicy_christmas_mode_state__";

function getMemoryChristmasMode(): boolean {
  const g = globalThis as Record<string, unknown>;
  if (typeof g[GLOBAL_THEME_KEY] === "boolean") {
    return g[GLOBAL_THEME_KEY] as boolean;
  }
  g[GLOBAL_THEME_KEY] = true;
  return true;
}

function setMemoryChristmasMode(enabled: boolean): void {
  const g = globalThis as Record<string, unknown>;
  g[GLOBAL_THEME_KEY] = enabled;
}

type SiteSettingRow = {
  key: string;
  value: { enabled?: boolean } | boolean | null;
};

function parseEnabledValue(raw: SiteSettingRow["value"]): boolean {
  if (typeof raw === "boolean") return raw;
  if (raw && typeof raw === "object" && typeof raw.enabled === "boolean") {
    return raw.enabled;
  }
  return true;
}

export async function getChristmasMode(): Promise<{
  christmasMode: boolean;
  storageMode: StorageMode;
}> {
  const mode = getStorageMode();
  if (mode === "supabase") {
    try {
      const rows = await supabaseRequest<SiteSettingRow[]>(
        "site_settings?key=eq.christmas_mode&select=key,value&limit=1",
        { method: "GET" },
      );
      if (rows.length > 0 && rows[0]) {
        const enabled = parseEnabledValue(rows[0].value);
        setMemoryChristmasMode(enabled);
        return { christmasMode: enabled, storageMode: "supabase" };
      }
      return { christmasMode: getMemoryChristmasMode(), storageMode: "supabase" };
    } catch {
      // Table not created yet or permission missing — fall back cleanly so the site never breaks.
      return { christmasMode: getMemoryChristmasMode(), storageMode: "memory" };
    }
  }
  return { christmasMode: getMemoryChristmasMode(), storageMode: mode };
}

export async function setChristmasMode(enabled: boolean): Promise<{
  christmasMode: boolean;
  storageMode: StorageMode;
}> {
  setMemoryChristmasMode(enabled);
  const mode = getStorageMode();
  if (mode === "supabase") {
    try {
      await supabaseRequest<unknown>("site_settings?on_conflict=key", {
        method: "POST",
        headers: {
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify({
          key: "christmas_mode",
          value: { enabled },
          updated_at: new Date().toISOString(),
        }),
      });
      return { christmasMode: enabled, storageMode: "supabase" };
    } catch {
      return { christmasMode: enabled, storageMode: "memory" };
    }
  }
  return { christmasMode: enabled, storageMode: mode };
}
