#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "data");
const dbPath = process.env.NSS_DATABASE_PATH?.trim() || path.join(dataDir, "nss.sqlite");

mkdirSync(dataDir, { recursive: true });
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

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
  CREATE TABLE IF NOT EXISTS site_stats (
    key TEXT PRIMARY KEY,
    value INTEGER NOT NULL DEFAULT 0
  );
  INSERT OR IGNORE INTO site_stats (key, value) VALUES ('programmes', 0);
`);

const count = db.prepare("SELECT COUNT(*) AS c FROM volunteers").get().c;
if (count === 0) {
  const volunteersFile = path.join(dataDir, "volunteers.json");
  if (existsSync(volunteersFile)) {
    const list = JSON.parse(readFileSync(volunteersFile, "utf8"));
    if (Array.isArray(list) && list.length > 0) {
      const insert = db.prepare(`
        INSERT OR IGNORE INTO volunteers (
          id, name, email, state, district, age, role, message, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const v of list) {
        if (!v?.id || !v?.name || !v?.email) continue;
        insert.run(
          v.id,
          v.name,
          v.email,
          v.state ?? "",
          v.district ?? "",
          Number(v.age) || 0,
          v.role ?? "Volunteer",
          v.message ?? "",
          v.createdAt ?? v.created_at ?? new Date().toISOString()
        );
      }
      console.log("• Migrated volunteers from volunteers.json");
    }
  }
}

const stats = {
  volunteers: db.prepare("SELECT COUNT(*) AS c FROM volunteers").get().c,
  programmes: db.prepare("SELECT value FROM site_stats WHERE key = 'programmes'").get()
    ?.value ?? 0,
};
db.close();

console.log("• Database:", dbPath);
console.log("• Volunteers:", stats.volunteers);
console.log("• Programmes (manual):", stats.programmes);
