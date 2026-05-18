export type LiveStats = {
  volunteers: number;
  districts: number;
  youthLeaders: number;
  programmes: number;
};

/** PHP endpoints (work on Hostinger static hosting). */
export const STATS_API_URL = "/api/nss-stats.php";
export const VOLUNTEER_API_URL = "/api/nss-volunteer.php";

export const NSS_STATS_UPDATED_EVENT = "nss:stats-updated";

export function notifyStatsUpdated(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(NSS_STATS_UPDATED_EVENT));
  }
}

export async function fetchLiveStats(): Promise<LiveStats | null> {
  try {
    const response = await fetch(`${STATS_API_URL}?_=${Date.now()}`, {
      cache: "no-store",
    });
    if (!response.ok) return null;
    const data = (await response.json()) as LiveStats;
    if (
      typeof data.volunteers !== "number" ||
      typeof data.districts !== "number" ||
      typeof data.youthLeaders !== "number" ||
      typeof data.programmes !== "number"
    ) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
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
    const response = await fetch(VOLUNTEER_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { stats?: LiveStats };
    return data.stats ?? null;
  } catch {
    return null;
  }
}
