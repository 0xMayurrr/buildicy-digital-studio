const ATTRIBUTION_STORAGE_KEY = "buildicy_first_touch_attribution_v1";

export type AttributionData = {
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landingPath?: string;
};

export function captureFirstTouchAttribution(): AttributionData {
  if (typeof window === "undefined") return {};

  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (existingRaw) {
      return JSON.parse(existingRaw) as AttributionData;
    }

    const params = new URLSearchParams(window.location.search);
    const data: AttributionData = {
      landingPath: window.location.pathname,
    };

    if (document.referrer) data.referrer = document.referrer;
    const utmSource = params.get("utm_source")?.trim();
    const utmMedium = params.get("utm_medium")?.trim();
    const utmCampaign = params.get("utm_campaign")?.trim();

    if (utmSource) data.utmSource = utmSource;
    if (utmMedium) data.utmMedium = utmMedium;
    if (utmCampaign) data.utmCampaign = utmCampaign;

    window.sessionStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify(data),
    );
    return data;
  } catch {
    return {};
  }
}

export function readAttribution(): AttributionData {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return captureFirstTouchAttribution();
    return JSON.parse(raw) as AttributionData;
  } catch {
    return {};
  }
}

export function escapeCsvCell(value: unknown): string {
  const str = value == null ? "" : String(value);
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(neutralized)) {
    return `"${neutralized.replace(/"/g, '""')}"`;
  }
  return neutralized;
}
