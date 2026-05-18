#!/usr/bin/env node
// Writes public/stats.json from SQLite (or legacy JSON) for static export fallback.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dataDir = path.join(root, "data");
const sqlitePath = path.join(dataDir, "nss.sqlite");
const volunteersFile = path.join(dataDir, "volunteers.json");
const statsFile = path.join(dataDir, "stats.json");
const outFile = path.join(root, "public", "stats.json");

function readJson(file, fallback) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function computeFromJson() {
  const volunteers = readJson(volunteersFile, []);
  const override = readJson(statsFile, { programmes: 0 });
  const list = Array.isArray(volunteers) ? volunteers : [];

  const districts = new Set(
    list
      .map((v) => {
        const state = String(v.state ?? "").trim().toLowerCase();
        const district = String(v.district ?? "").trim().toLowerCase();
        if (!district) return "";
        return state ? `${state}::${district}` : district;
      })
      .filter(Boolean)
  );

  const youthLeaders = list.filter((v) => {
    const role = String(v.role ?? "").toLowerCase();
    const age = Number(v.age);
    return role.includes("youth") || (Number.isFinite(age) && age > 0 && age < 30);
  }).length;

  return {
    volunteers: list.length,
    districts: districts.size,
    youthLeaders,
    programmes: Number(override.programmes ?? 0),
  };
}

function computeFromSqlite() {
  const Database = require("better-sqlite3");
  const db = new Database(sqlitePath, { readonly: true });

  const { volunteers } = db
    .prepare("SELECT COUNT(*) AS volunteers FROM volunteers")
    .get();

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
    .get();

  const { youthLeaders } = db
    .prepare(
      `SELECT COUNT(*) AS youthLeaders
       FROM volunteers
       WHERE lower(role) LIKE '%youth%'
          OR (age > 0 AND age < 30)`
    )
    .get();

  const row = db
    .prepare("SELECT value FROM site_stats WHERE key = 'programmes'")
    .get();

  db.close();

  return {
    volunteers,
    districts,
    youthLeaders,
    programmes: Number(row?.value ?? 0),
  };
}

const stats = existsSync(sqlitePath) ? computeFromSqlite() : computeFromJson();

mkdirSync(path.dirname(outFile), { recursive: true });
writeFileSync(outFile, `${JSON.stringify(stats, null, 2)}\n`);
console.log("• Wrote public/stats.json", stats);
