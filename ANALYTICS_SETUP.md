# Visitor Analytics & Lead Capture Setup (Option B)

This project now includes:
- `POST /api/track` — records anonymous page views with hashed daily visitor IDs, device/browser, referrer, UTM tags, and approximate geo-location from Cloudflare edge headers (`cf-ipcountry`, `cf-region`, `cf-ipcity`, `cf-timezone`).
- `POST /api/lead` — validates and stores enquiries from `/contact` (name, email, phone/WhatsApp, company, city, country, topic, message, attribution, and server-side geo-location) and forwards a best-effort email notification via FormSubmit.
- `GET /api/admin/stats?days=14` — protected stats & leads endpoint powering the `/admin` dashboard.
- `src/components/VisitorTracker.tsx` — mounted in `src/routes/__root.tsx` to track initial loads and SPA navigations while skipping `/admin` and `/api`.
- `/admin` — dashboard with KPI cards, daily views vs. unique visitors chart, top locations/pages/referrers/devices, captured leads table, and CSV export.

> **Important (Lovable):** Per `AGENTS.md`, do not add files inside `supabase/migrations/` or `drizzle/` by hand. Ask Lovable (or run this in your Supabase SQL Editor) to create the tables below.

## 1. Create Database Tables (Ask Lovable or run in Supabase SQL Editor)

```sql
create table if not exists public.page_views (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  visit_date date not null,
  visitor_hash text not null,
  path text not null,
  title text,
  country text,
  region text,
  city text,
  timezone text,
  referrer_host text,
  device_type text not null default 'unknown',
  browser text not null default 'Other',
  utm_source text,
  utm_medium text,
  utm_campaign text
);

create index if not exists idx_page_views_visit_date on public.page_views (visit_date desc);
create index if not exists idx_page_views_path on public.page_views (path);
create index if not exists idx_page_views_visitor_hash on public.page_views (visit_date, visitor_hash);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  company text,
  city text,
  country text,
  geo_country text,
  geo_region text,
  geo_city text,
  category text not null default 'Buildicy Enquiry',
  message text not null,
  source_path text,
  referrer_host text,
  utm_source text,
  utm_medium text,
  utm_campaign text
);

create index if not exists idx_leads_created_at on public.leads (created_at desc);

create table if not exists public.engagements (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  visitor_id text not null,
  path text not null,
  time_on_page_ms integer not null default 0,
  max_scroll_pct integer not null default 0,
  clicks jsonb not null default '[]',
  score integer not null default 0,
  score_breakdown jsonb not null default '{}'
);

create index if not exists idx_engagements_visitor_id on public.engagements (visitor_id);
create index if not exists idx_engagements_path on public.engagements (path);
create index if not exists idx_engagements_created_at on public.engagements (created_at desc);

alter table public.page_views enable row level security;
alter table public.leads enable row level security;
alter table public.engagements enable row level security;
-- Grant access explicitly to service_role (required on newer Supabase setups)
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.page_views to service_role;
grant select, insert, update, delete on table public.leads to service_role;
grant select, insert, update, delete on table public.engagements to service_role;

-- Optional: persist the /admin Christmas Holiday Mode toggle across deploys
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
grant select, insert, update, delete on table public.site_settings to service_role;
-- No public anon policies are needed: the server API routes use SUPABASE_SERVICE_ROLE_KEY.
```

## 2. Configure Secrets

Add these server-side environment variables in **Lovable Secrets** (or your Cloudflare/hosting environment — copy from `.env.example`):

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ANALYTICS_HASH_SALT` (any random secret string)
- `ADMIN_DASHBOARD_KEY` (strong password used to unlock `/admin`)
- `FORMSUBMIT_ENABLED` (optional, defaults to `true`; set `false` to skip FormSubmit forwarding)

In local dev (when `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` are unset), the endpoints automatically use an in-memory store so you can test tracking, `/contact`, and `/admin` immediately. Data resets on server restart until Supabase is connected.
