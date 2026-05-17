import { SITE_STATS } from "@/lib/site-config";

const labels: { key: keyof typeof SITE_STATS; label: string }[] = [
  { key: "volunteers", label: "Active Volunteers" },
  { key: "districts", label: "District Chapters" },
  { key: "youthLeaders", label: "Youth Leaders" },
  { key: "programmes", label: "Public Programmes" },
];

export default function LiveStats() {
  return (
    <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
      {labels.map(({ key, label }) => (
        <div key={key}>
          <dt className="text-2xl sm:text-3xl font-extrabold text-[color:var(--brand-blue)] tabular-nums">
            {SITE_STATS[key].toLocaleString()}
          </dt>
          <dd className="text-xs uppercase tracking-wider text-[color:var(--muted)] mt-1">
            {label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
