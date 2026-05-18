import fs from "node:fs/promises";
import path from "node:path";

export type Volunteer = {
  id: string;
  name: string;
  email: string;
  state: string;
  district: string;
  age: number;
  role: string;
  message: string;
  createdAt: string;
};

export type StatsOverride = {
  programmes: number;
};

export type LiveStats = {
  volunteers: number;
  districts: number;
  youthLeaders: number;
  programmes: number;
};

const dataDir = path.join(process.cwd(), "data");
const volunteersFile = path.join(dataDir, "volunteers.json");
const statsFile = path.join(dataDir, "stats.json");

async function ensureDataDir() {
  await fs.mkdir(dataDir, { recursive: true });
}

export async function readVolunteers(): Promise<Volunteer[]> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(volunteersFile, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as Volunteer[];
    return [];
  } catch {
    return [];
  }
}

export async function appendVolunteer(volunteer: Volunteer): Promise<void> {
  const existing = await readVolunteers();
  existing.push(volunteer);
  await ensureDataDir();
  await fs.writeFile(volunteersFile, JSON.stringify(existing, null, 2), "utf8");
}

export async function readStatsOverride(): Promise<StatsOverride> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(statsFile, "utf8");
    const parsed = JSON.parse(raw) as Partial<StatsOverride>;
    return { programmes: Number(parsed.programmes ?? 0) };
  } catch {
    return { programmes: 0 };
  }
}

export async function computeStats(): Promise<LiveStats> {
  const [volunteers, override] = await Promise.all([
    readVolunteers(),
    readStatsOverride(),
  ]);

  const districts = new Set(
    volunteers
      .map((v) => {
        const state = (v.state ?? "").trim().toLowerCase();
        const district = (v.district ?? "").trim().toLowerCase();
        if (!district) return "";
        return state ? `${state}::${district}` : district;
      })
      .filter(Boolean)
  );

  const youthLeaders = volunteers.filter((v) => {
    const role = (v.role ?? "").toLowerCase();
    return role.includes("youth") || (Number.isFinite(v.age) && v.age > 0 && v.age < 30);
  }).length;

  return {
    volunteers: volunteers.length,
    districts: districts.size,
    youthLeaders,
    programmes: override.programmes,
  };
}
