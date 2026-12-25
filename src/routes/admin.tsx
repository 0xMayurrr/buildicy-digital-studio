import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  Database,
  Download,
  Flame,
  Globe,
  Lock,
  Mail,
  MousePointer2,
  RefreshCw,
  Snowflake,
  Thermometer,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { useChristmasMode } from "../components/ChristmasModeProvider";
import { escapeCsvCell } from "../lib/analytics-client";
import { scoreTier } from "../lib/engagement-tracker";
import type {
  AdminStatsResponse,
  BreakdownItem,
  LeadRecord,
} from "../lib/analytics-server";

const ADMIN_KEY_STORAGE = "buildicy_admin_dashboard_key";
const DAY_OPTIONS = [7, 14, 30] as const;

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Analytics & Leads — Buildicy" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboardPage,
});

function formatShortDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  return `${monthNames[monthIndex] ?? parts[1]} ${day}`;
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatLeadLocation(lead: LeadRecord): string {
  const submitted = [lead.city, lead.country].filter(Boolean).join(", ");
  const detected = [lead.geo_city, lead.geo_region, lead.geo_country]
    .filter(Boolean)
    .join(", ");
  if (submitted && detected && submitted.toLowerCase() !== detected.toLowerCase()) {
    return `${submitted} (geo: ${detected})`;
  }
  return submitted || detected || "Unknown";
}

function BreakdownCard({
  title,
  items,
  emptyLabel,
}: {
  title: string;
  items: BreakdownItem[];
  emptyLabel: string;
}) {
  const maxCount = items.reduce((max, item) => Math.max(max, item.count), 1);

  return (
    <div className="admin-panel">
      <h2 className="admin-panel__title">{title}</h2>
      {items.length === 0 ? (
        <p className="admin-empty">{emptyLabel}</p>
      ) : (
        <ul className="admin-breakdown">
          {items.map((item) => (
            <li key={item.label} className="admin-breakdown__row">
              <div className="admin-breakdown__meta">
                <span className="admin-breakdown__label">{item.label}</span>
                <span className="admin-breakdown__count">{item.count}</span>
              </div>
              <div className="admin-breakdown__bar">
                <div
                  className="admin-breakdown__fill"
                  style={{ width: `${Math.max((item.count / maxCount) * 100, 4)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AdminDashboardPage() {
  const { christmasMode, setChristmasModeLocal } = useChristmasMode();
  const [days, setDays] = useState<number>(14);
  const [adminKey, setAdminKey] = useState<string>("");
  const [keyDraft, setKeyDraft] = useState<string>("");
  const [needsAuth, setNeedsAuth] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [themeSaving, setThemeSaving] = useState<boolean>(false);
  const [themeStatus, setThemeStatus] = useState<string>("");

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(ADMIN_KEY_STORAGE);
      if (saved) {
        setAdminKey(saved);
        setKeyDraft(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const fetchStats = useCallback(
    async (selectedDays: number, keyOverride?: string) => {
      setLoading(true);
      setError("");

      const activeKey = keyOverride ?? adminKey;
      const headers: Record<string, string> = {};
      if (activeKey) {
        headers["x-admin-key"] = activeKey;
      }

      try {
        const response = await fetch(`/api/admin/stats?days=${selectedDays}`, {
          headers,
          cache: "no-store",
        });
        const data = (await response.json().catch(() => null)) as
          | (AdminStatsResponse & { ok: true })
          | { ok?: false; error?: string; requiresKey?: boolean }
          | null;

        if (response.status === 401) {
          setNeedsAuth(true);
          setStats(null);
          setError(
            activeKey
              ? data && "error" in data && data.error
                ? data.error
                : "Invalid admin key."
              : "",
          );
          return;
        }

        if (!response.ok || !data || !("summary" in data)) {
          setError(
            data && "error" in data && data.error
              ? data.error
              : "Could not load analytics data.",
          );
          return;
        }

        setNeedsAuth(false);
        setStats(data);
      } catch {
        setError("Network error while loading analytics.");
      } finally {
        setLoading(false);
      }
    },
    [adminKey],
  );

  useEffect(() => {
    void fetchStats(days);
  }, [days, fetchStats]);

  const handleUnlock = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = keyDraft.trim();
    if (!trimmed) return;
    setAdminKey(trimmed);
    try {
      window.sessionStorage.setItem(ADMIN_KEY_STORAGE, trimmed);
    } catch {
      // ignore storage errors
    }
    void fetchStats(days, trimmed);
  };

  const handleToggleChristmas = async () => {
    if (themeSaving) return;
    const nextValue = !christmasMode;
    setThemeSaving(true);
    setThemeStatus("");

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (adminKey) {
      headers["x-admin-key"] = adminKey;
    }

    try {
      const response = await fetch("/api/admin/theme", {
        method: "POST",
        headers,
        body: JSON.stringify({ christmasMode: nextValue }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        christmasMode?: boolean;
        storageMode?: string;
        error?: string;
      } | null;

      if (response.status === 401) {
        setNeedsAuth(true);
        setThemeStatus(data?.error ?? "Admin key required.");
        return;
      }
      if (!response.ok || !data?.ok) {
        setThemeStatus(data?.error ?? "Failed to update theme setting.");
        return;
      }

      setChristmasModeLocal(Boolean(data.christmasMode));
      setThemeStatus(
        data.storageMode === "supabase"
          ? nextValue
            ? "Christmas theme enabled (saved in Supabase)."
            : "Website returned to normal mode (saved in Supabase)."
          : nextValue
            ? "Christmas theme enabled (temporary memory store — add site_settings table in Supabase for persistence)."
            : "Website returned to normal mode (temporary memory store — add site_settings table in Supabase for persistence).",
      );
    } catch {
      setThemeStatus("Network error while saving Christmas mode.");
    } finally {
      setThemeSaving(false);
    }
  };

  const handleExportLeadsCsv = () => {
    if (!stats || stats.leads.length === 0) return;
    const headers = [
      "Created At",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Location",
      "Category",
      "Source Path",
      "Referrer",
      "UTM Source",
      "Message",
    ];
    const rows = stats.leads.map((lead) => [
      lead.created_at,
      lead.name,
      lead.email,
      lead.phone ?? "",
      lead.company ?? "",
      formatLeadLocation(lead),
      lead.category,
      lead.source_path ?? "",
      lead.referrer_host ?? "",
      lead.utm_source ?? "",
      lead.message,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `buildicy-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const chartData =
    (stats?.daily ?? []).map((d) => ({
      ...d,
      label: formatShortDate(d.date),
    }));
  const leadScores = stats?.leadScores ?? [];
  const heatmapClicks = stats?.heatmapClicks ?? [];
  const leads = stats?.leads ?? [];
  const topLocations = stats?.topLocations ?? [];

  return (
    <main className="site-shell">
      <SiteHeader />

      <section
        className="admin-shell page-gutter"
        aria-labelledby="admin-heading"
      >
        <header className="admin-header">
          <div>
            <span className="eyebrow eyebrow--accent">INTERNAL ANALYTICS</span>
            <h1 className="admin-title" id="admin-heading">
              Visitors &amp; Leads
            </h1>
          </div>

          {!needsAuth && (
            <div className="admin-controls">
              <div className="admin-range" role="group" aria-label="Time range">
                {DAY_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`admin-range__btn${days === option ? " is-active" : ""}`}
                    onClick={() => setDays(option)}
                  >
                    {option}d
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="contact-copy-btn"
                onClick={() => void fetchStats(days)}
                disabled={loading}
              >
                <RefreshCw aria-hidden="true" />
                {loading ? "Refreshing..." : "Refresh"}
              </button>
            </div>
          )}
        </header>

        {needsAuth ? (
          <div className="admin-panel admin-auth">
            <div className="admin-auth__icon" aria-hidden="true">
              <Lock />
            </div>
            <h2 className="admin-panel__title">Enter Admin Dashboard Key</h2>
            <p className="admin-empty">
              Set <code>ADMIN_DASHBOARD_KEY</code> in your server environment
              variables and enter it here to view visitor stats and captured
              leads.
            </p>
            <form className="admin-auth__form" onSubmit={handleUnlock}>
              <input
                type="password"
                value={keyDraft}
                onChange={(e) => setKeyDraft(e.target.value)}
                placeholder="Admin key"
                autoComplete="current-password"
                required
              />
              <button type="submit" className="pill-link pill-link--primary">
                Unlock
              </button>
            </form>
            {error && <p className="form-status form-status--error">{error}</p>}
          </div>
        ) : (
          <>
            {stats && stats.storageMode !== "supabase" && (
              <div className="admin-notice" role="status">
                <Database aria-hidden="true" />
                <span>
                  {stats.storageMode === "memory"
                    ? "Running on the temporary local dev memory store. Data resets when the server restarts — connect SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for persistent tracking."
                    : "Database is not configured on this production deployment. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to your server secrets to persist visits and leads."}
                </span>
              </div>
            )}

            {error && <p className="form-status form-status--error">{error}</p>}

            <div className="admin-panel admin-theme-card">
              <div className="admin-theme-card__info">
                <div className="admin-theme-card__icon" aria-hidden="true">
                  <Snowflake />
                </div>
                <div>
                  <h2 className="admin-theme-card__title">
                    Christmas Holiday Mode
                  </h2>
                  <p className="admin-theme-card__desc">
                    {christmasMode
                      ? "Active: Santa hat on BUILDICY, snowfall, scraping Santa & snowman animation, and festive logo/favicon are visible across the site."
                      : "Disabled: The website is in normal mode with the standard logo, favicon, and clean hero."}
                  </p>
                </div>
              </div>

              <div className="admin-theme-card__actions">
                <button
                  type="button"
                  role="switch"
                  aria-checked={christmasMode}
                  aria-label="Toggle Christmas Holiday Mode"
                  disabled={themeSaving}
                  onClick={() => void handleToggleChristmas()}
                  className={`admin-switch${christmasMode ? " is-on" : ""}`}
                >
                  <span className="admin-switch__thumb" />
                </button>
                <span className="admin-theme-card__state">
                  {themeSaving
                    ? "Saving..."
                    : christmasMode
                      ? "ON"
                      : "OFF"}
                </span>
              </div>
              {themeStatus && (
                <p className="admin-theme-card__status" role="status">
                  {themeStatus}
                </p>
              )}
            </div>

            <div className="admin-kpis">
              <article className="admin-kpi">
                <span className="admin-kpi__label">
                  <Activity aria-hidden="true" /> Today&apos;s Views
                </span>
                <strong className="admin-kpi__value">
                  {stats ? stats.summary.todayViews : "—"}
                </strong>
                <span className="admin-kpi__sub">
                  {stats
                    ? `${stats.summary.todayUniqueVisitors} unique visitors today`
                    : "UTC day"}
                </span>
              </article>

              <article className="admin-kpi">
                <span className="admin-kpi__label">
                  <Users aria-hidden="true" /> Unique Visitors ({days}d)
                </span>
                <strong className="admin-kpi__value">
                  {stats ? stats.summary.uniqueVisitors : "—"}
                </strong>
                <span className="admin-kpi__sub">
                  {stats ? `${stats.summary.totalViews} total page views` : ""}
                </span>
              </article>

              <article className="admin-kpi">
                <span className="admin-kpi__label">
                  <Mail aria-hidden="true" /> Captured Leads
                </span>
                <strong className="admin-kpi__value">
                  {stats ? stats.summary.totalLeads : "—"}
                </strong>
                <span className="admin-kpi__sub">
                  {stats
                    ? `${stats.summary.recentLeadsCount} in the last ${days} days`
                    : ""}
                </span>
              </article>

              <article className="admin-kpi">
                <span className="admin-kpi__label">
                  <Globe aria-hidden="true" /> Top Location
                </span>
                <strong className="admin-kpi__value admin-kpi__value--sm">
                  {topLocations[0]?.label ?? "—"}
                </strong>
                <span className="admin-kpi__sub">
                  {topLocations[0]
                    ? `${topLocations[0].count} visits`
                    : "No visits yet"}
                </span>
              </article>
            </div>

            <div className="admin-panel admin-chart-panel">
              <div className="admin-panel__head">
                <h2 className="admin-panel__title">Daily Traffic ({days} days)</h2>
                <span className="admin-legend">
                  <span className="admin-legend__dot admin-legend__dot--views" />
                  Views
                  <span className="admin-legend__dot admin-legend__dot--unique" />
                  Unique Visitors
                </span>
              </div>

              <div className="admin-chart">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={260}>
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#b07cff" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#b07cff" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                      <XAxis
                        dataKey="label"
                        stroke="rgba(255,255,255,0.45)"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        allowDecimals={false}
                        stroke="rgba(255,255,255,0.45)"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        width={32}
                      />
                      <Tooltip
                        contentStyle={{
                          background: "#120e1b",
                          border: "1px solid rgba(255,255,255,0.14)",
                          borderRadius: "10px",
                          fontSize: "12px",
                          color: "#fff",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="views"
                        name="Page Views"
                        stroke="#b07cff"
                        strokeWidth={2}
                        fill="url(#viewsFill)"
                      />
                      <Area
                        type="monotone"
                        dataKey="uniqueVisitors"
                        name="Unique Visitors"
                        stroke="#f4f2f8"
                        strokeWidth={2}
                        fill="transparent"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="admin-empty">Loading traffic chart...</p>
                )}
              </div>
            </div>

            <div className="admin-grid">
              <BreakdownCard
                title="Top Locations"
                items={stats?.topLocations ?? []}
                emptyLabel="No location data yet. Visit a page or deploy behind Cloudflare for city/country headers."
              />
              <BreakdownCard
                title="Top Pages"
                items={stats?.topPages ?? []}
                emptyLabel="No page views recorded yet."
              />
              <BreakdownCard
                title="Referrers / Sources"
                items={stats?.topReferrers ?? []}
                emptyLabel="No referrer data recorded yet."
              />
              <BreakdownCard
                title="Devices"
                items={stats?.devices ?? []}
                emptyLabel="No device data recorded yet."
              />
            </div>

            <div className="admin-panel">
              <div className="admin-panel__head">
                <h2 className="admin-panel__title">Captured Leads</h2>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={handleExportLeadsCsv}
                  disabled={leads.length === 0}
                >
                  <Download aria-hidden="true" />
                  Export CSV
                </button>
              </div>

              {leads.length === 0 ? (
                <p className="admin-empty">
                  No leads captured yet. Submit the form on <code>/contact</code>{" "}
                  to test lead capture.
                </p>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>When</th>
                        <th>Contact</th>
                        <th>Location</th>
                        <th>Topic / Source</th>
                        <th>Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr key={lead.id}>
                          <td className="admin-table__nowrap">
                            {formatDateTime(lead.created_at)}
                          </td>
                          <td>
                            <div className="admin-lead-name">{lead.name}</div>
                            <a
                              className="admin-lead-link"
                              href={`mailto:${lead.email}`}
                            >
                              {lead.email}
                            </a>
                            {lead.phone && (
                              <div className="admin-lead-meta">{lead.phone}</div>
                            )}
                            {lead.company && (
                              <div className="admin-lead-meta">{lead.company}</div>
                            )}
                          </td>
                          <td>{formatLeadLocation(lead)}</td>
                          <td>
                            <div>{lead.category}</div>
                            <div className="admin-lead-meta">
                              {lead.utm_source || lead.referrer_host || "Direct"}
                            </div>
                          </td>
                          <td className="admin-table__msg">{lead.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div className="admin-panel">
              <div className="admin-panel__head">
                <h2 className="admin-panel__title">
                  <Thermometer aria-hidden="true" /> Lead Scoring
                </h2>
                <span className="admin-empty" style={{ fontSize: "11px" }}>
                  Ranked by engagement across all pages
                </span>
              </div>
              {leadScores.length === 0 ? (
                <p className="admin-empty">No engagement data yet. Visitors need to spend time on pages for scores to appear.</p>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Visitor</th>
                        <th>Score</th>
                        <th>Tier</th>
                        <th>Pages Visited</th>
                        <th>Time Spent</th>
                        <th>Last Seen</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leadScores.map((entry) => (
                        <tr key={entry.visitorId}>
                          <td className="admin-table__nowrap" style={{ fontFamily: "monospace", fontSize: "11px", opacity: 0.7 }}>
                            {entry.visitorId.slice(0, 14)}…
                          </td>
                          <td>
                            <div className="admin-score-bar">
                              <div
                                className={`admin-score-bar__fill admin-score-bar__fill--${entry.tier}`}
                                style={{ width: `${entry.totalScore}%` }}
                              />
                              <span>{entry.totalScore}</span>
                            </div>
                          </td>
                          <td>
                            <span className={`admin-tier admin-tier--${entry.tier}`}>
                              {entry.tier === "hot" && <Flame aria-hidden="true" />}
                              {entry.tier === "warm" && <Thermometer aria-hidden="true" />}
                              {entry.tier === "cold" && <Activity aria-hidden="true" />}
                              {entry.tier.toUpperCase()}
                            </span>
                          </td>
                          <td style={{ fontSize: "11px" }}>
                            {entry.pagesVisited.join(" → ")}
                          </td>
                          <td className="admin-table__nowrap">
                            {Math.round(entry.totalTimeMs / 1000)}s
                          </td>
                          <td className="admin-table__nowrap">
                            {formatDateTime(entry.lastSeen)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="admin-panel">
              <div className="admin-panel__head">
                <h2 className="admin-panel__title">
                  <MousePointer2 aria-hidden="true" /> Click Heatmap
                </h2>
                <span className="admin-empty" style={{ fontSize: "11px" }}>
                  Most engaged page: <strong style={{ color: "var(--purple-soft)" }}>{stats?.heatmapPath ?? "/"}</strong>
                </span>
              </div>
              {heatmapClicks.length === 0 ? (
                <p className="admin-empty">No click data yet. Clicks will appear here once visitors interact with pages.</p>
              ) : (
                <div className="admin-heatmap">
                  <div className="admin-heatmap__screen">
                    <div className="admin-heatmap__label">0%</div>
                    {heatmapClicks.map((click, i) => (
                      <div
                        key={i}
                        className="admin-heatmap__dot"
                        style={{
                          left: `${click.x}%`,
                          top: `${click.y}%`,
                        }}
                        title={`${click.tag}${click.text ? `: "${click.text}"` : ""}`}
                      />
                    ))}
                    <div className="admin-heatmap__label admin-heatmap__label--bottom">100%</div>
                  </div>
                  <p className="admin-empty" style={{ marginTop: "12px" }}>
                    {heatmapClicks.length} clicks recorded on <code>{stats?.heatmapPath ?? "/"}</code>
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}
