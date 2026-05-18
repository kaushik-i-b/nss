import { getDb } from "@/lib/db";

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

type VolunteerRow = {
  id: string;
  name: string;
  email: string;
  state: string;
  district: string;
  age: number;
  role: string;
  message: string;
  created_at: string;
};

function rowToVolunteer(row: VolunteerRow): Volunteer {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    state: row.state,
    district: row.district,
    age: row.age,
    role: row.role,
    message: row.message,
    createdAt: row.created_at,
  };
}

export async function readVolunteers(): Promise<Volunteer[]> {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, name, email, state, district, age, role, message, created_at
       FROM volunteers
       ORDER BY created_at DESC`
    )
    .all() as VolunteerRow[];
  return rows.map(rowToVolunteer);
}

export async function appendVolunteer(volunteer: Volunteer): Promise<void> {
  const db = getDb();
  db.prepare(
    `INSERT INTO volunteers (
      id, name, email, state, district, age, role, message, created_at
    ) VALUES (
      @id, @name, @email, @state, @district, @age, @role, @message, @createdAt
    )`
  ).run({
    id: volunteer.id,
    name: volunteer.name,
    email: volunteer.email,
    state: volunteer.state,
    district: volunteer.district,
    age: volunteer.age,
    role: volunteer.role,
    message: volunteer.message,
    createdAt: volunteer.createdAt,
  });
}

export async function readStatsOverride(): Promise<StatsOverride> {
  const db = getDb();
  const row = db
    .prepare("SELECT value FROM site_stats WHERE key = 'programmes'")
    .get() as { value: number } | undefined;
  return { programmes: Number(row?.value ?? 0) };
}

export async function setProgrammesCount(count: number): Promise<void> {
  const db = getDb();
  const value = Math.max(0, Math.floor(count));
  db.prepare(
    `INSERT INTO site_stats (key, value) VALUES ('programmes', @value)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`
  ).run({ value });
}

export async function computeStats(): Promise<LiveStats> {
  const db = getDb();

  const { volunteers } = db
    .prepare("SELECT COUNT(*) AS volunteers FROM volunteers")
    .get() as { volunteers: number };

  const { districts } = db
    .prepare(
      `SELECT COUNT(DISTINCT
         CASE
           WHEN trim(state) != '' THEN lower(trim(state)) || '::' || lower(trim(district))
           ELSE lower(trim(district))
         END
       ) AS districts
       FROM volunteers
       WHERE trim(district) != ''`
    )
    .get() as { districts: number };

  const { youthLeaders } = db
    .prepare(
      `SELECT COUNT(*) AS youthLeaders
       FROM volunteers
       WHERE lower(role) LIKE '%youth%'
          OR (age > 0 AND age < 30)`
    )
    .get() as { youthLeaders: number };

  const override = await readStatsOverride();

  return {
    volunteers,
    districts,
    youthLeaders,
    programmes: override.programmes,
  };
}
