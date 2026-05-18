"use client";

import { useCallback, useEffect, useState } from "react";
import {
  fetchLiveStats,
  NSS_STATS_PATCH_EVENT,
  NSS_STATS_UPDATED_EVENT,
  type LiveStats,
} from "@/lib/stats-api";

const initialStats: LiveStats = {
  volunteers: 0,
  districts: 0,
  youthLeaders: 0,
  programmes: 0,
};

const labels: { key: keyof LiveStats; label: string }[] = [
  { key: "volunteers", label: "Active Volunteers" },
  { key: "districts", label: "District Chapters" },
  { key: "youthLeaders", label: "Youth Leaders" },
  { key: "programmes", label: "Public Programmes" },
];

export default function LiveStats() {
  const [stats, setStats] = useState<LiveStats>(initialStats);

  const refresh = useCallback(async () => {
    const data = await fetchLiveStats();
    if (data) setStats(data);
  }, []);

  useEffect(() => {
    void refresh();
    const interval = setInterval(refresh, 5000);
    const onUpdate = () => void refresh();
    const onPatch = (event: Event) => {
      const detail = (event as CustomEvent<Partial<LiveStats>>).detail;
      if (!detail) return;
      setStats((prev) => ({
        volunteers: prev.volunteers + (detail.volunteers ?? 0),
        districts: prev.districts + (detail.districts ?? 0),
        youthLeaders: prev.youthLeaders + (detail.youthLeaders ?? 0),
        programmes: prev.programmes + (detail.programmes ?? 0),
      }));
    };
    window.addEventListener(NSS_STATS_UPDATED_EVENT, onUpdate);
    window.addEventListener(NSS_STATS_PATCH_EVENT, onPatch);
    return () => {
      clearInterval(interval);
      window.removeEventListener(NSS_STATS_UPDATED_EVENT, onUpdate);
      window.removeEventListener(NSS_STATS_PATCH_EVENT, onPatch);
    };
  }, [refresh]);

  return (
    <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
      {labels.map(({ key, label }) => (
        <div key={key}>
          <dt className="text-2xl sm:text-3xl font-extrabold text-[color:var(--brand-blue)] tabular-nums">
            {stats[key].toLocaleString()}
          </dt>
          <dd className="text-xs uppercase tracking-wider text-[color:var(--muted)] mt-1">
            {label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
