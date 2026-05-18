export type LiveStats = {
  volunteers: number;
  districts: number;
  youthLeaders: number;
  programmes: number;
};

export const NSS_STATS_UPDATED_EVENT = "nss:stats-updated";
export const NSS_STATS_PATCH_EVENT = "nss:stats-patch";

/** Optional remote API when the site is static-only on another host. */
const STATS_API_BASE = (
  process.env.NEXT_PUBLIC_STATS_API_BASE ?? ""
).replace(/\/$/, "");

export function notifyStatsUpdated(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(NSS_STATS_UPDATED_EVENT));
  }
}

/** Optimistic UI when the stats API is unreachable. */
export function bumpVolunteerStatsLocally(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(NSS_STATS_PATCH_EVENT, {
      detail: { volunteers: 1 } satisfies Partial<LiveStats>,
    })
  );
}

function isValidStats(data: unknown): data is LiveStats {
  if (!data || typeof data !== "object") return false;
  const s = data as LiveStats;
  return (
    typeof s.volunteers === "number" &&
    typeof s.districts === "number" &&
    typeof s.youthLeaders === "number" &&
    typeof s.programmes === "number"
  );
}

async function fetchJson(url: string): Promise<LiveStats | null> {
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    return isValidStats(data) ? data : null;
  } catch {
    return null;
  }
}

function apiUrl(path: string, cacheBust?: string): string {
  const base = STATS_API_BASE || "";
  const url = `${base}${path}`;
  return cacheBust ? `${url}?${cacheBust}` : url;
}

export async function fetchLiveStats(): Promise<LiveStats | null> {
  const cacheBust = `_=${Date.now()}`;
  const fromApi = await fetchJson(apiUrl("/api/stats/", cacheBust));
  if (fromApi) return fromApi;
  return fetchJson(`/stats.json?${cacheBust}`);
}

export async function recordVolunteer(payload: {
  name: string;
  email: string;
  state: string;
  district: string;
  age: number;
  role: string;
  message: string;
}): Promise<LiveStats | null> {
  try {
    const response = await fetch(apiUrl("/api/volunteers/"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { stats?: LiveStats };
    return data.stats && isValidStats(data.stats) ? data.stats : null;
  } catch {
    return null;
  }
}
