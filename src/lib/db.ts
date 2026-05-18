import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const dataDir = path.join(process.cwd(), "data");
const defaultDbPath = path.join(dataDir, "nss.sqlite");

let database: Database.Database | null = null;

function dbPath(): string {
  return process.env.NSS_DATABASE_PATH?.trim() || defaultDbPath;
}

function initSchema(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS volunteers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      state TEXT NOT NULL,
      district TEXT NOT NULL,
      age INTEGER NOT NULL DEFAULT 0,
      role TEXT NOT NULL DEFAULT 'Volunteer',
      message TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_volunteers_created_at
      ON volunteers (created_at);

    CREATE TABLE IF NOT EXISTS site_stats (
      key TEXT PRIMARY KEY,
      value INTEGER NOT NULL DEFAULT 0
    );

    INSERT OR IGNORE INTO site_stats (key, value) VALUES ('programmes', 0);
  `);
}

function migrateFromJsonIfNeeded(db: Database.Database): void {
  const count = (
    db.prepare("SELECT COUNT(*) AS c FROM volunteers").get() as { c: number }
  ).c;
  if (count > 0) return;

  const volunteersFile = path.join(dataDir, "volunteers.json");
  if (!fs.existsSync(volunteersFile)) return;

  let list: unknown[];
  try {
    const parsed = JSON.parse(fs.readFileSync(volunteersFile, "utf8"));
    list = Array.isArray(parsed) ? parsed : [];
  } catch {
    return;
  }

  if (list.length === 0) return;

  const insert = db.prepare(`
    INSERT OR IGNORE INTO volunteers (
      id, name, email, state, district, age, role, message, created_at
    ) VALUES (
      @id, @name, @email, @state, @district, @age, @role, @message, @created_at
    )
  `);

  const migrate = db.transaction((rows: unknown[]) => {
    for (const row of rows) {
      if (!row || typeof row !== "object") continue;
      const v = row as Record<string, unknown>;
      const id = String(v.id ?? "").trim();
      const name = String(v.name ?? "").trim();
      const email = String(v.email ?? "").trim();
      if (!id || !name || !email) continue;
      insert.run({
        id,
        name,
        email,
        state: String(v.state ?? "").trim(),
        district: String(v.district ?? "").trim(),
        age: Number.isFinite(Number(v.age)) ? Number(v.age) : 0,
        role: String(v.role ?? "Volunteer").trim() || "Volunteer",
        message: String(v.message ?? "").trim(),
        created_at:
          String(v.createdAt ?? v.created_at ?? "").trim() ||
          new Date().toISOString(),
      });
    }
  });

  migrate(list);
}

function migrateStatsJsonIfNeeded(db: Database.Database): void {
  const statsFile = path.join(dataDir, "stats.json");
  if (!fs.existsSync(statsFile)) return;

  try {
    const parsed = JSON.parse(fs.readFileSync(statsFile, "utf8")) as {
      programmes?: number;
    };
    const programmes = Number(parsed.programmes ?? 0);
    if (Number.isFinite(programmes) && programmes > 0) {
      db.prepare(
        "INSERT INTO site_stats (key, value) VALUES ('programmes', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
      ).run(programmes);
    }
  } catch {
    /* ignore */
  }
}

export function getDb(): Database.Database {
  if (database) return database;

  fs.mkdirSync(dataDir, { recursive: true });
  database = new Database(dbPath());
  database.pragma("journal_mode = WAL");
  database.pragma("foreign_keys = ON");
  initSchema(database);
  migrateFromJsonIfNeeded(database);
  migrateStatsJsonIfNeeded(database);

  return database;
}

export function getDatabasePath(): string {
  return dbPath();
}
