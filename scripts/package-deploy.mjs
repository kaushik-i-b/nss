#!/usr/bin/env node
// Package the Next.js standalone build for Node hosting (VPS / Hostinger Node.js).
// Produces:
//   dist/nss-site.zip
//   dist/nss-site.tar.gz
//
// Pre-req: `npm run build` (with `output: "standalone"` in next.config.ts).

import { execSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, cpSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const standalone = path.join(root, ".next", "standalone");
const staticDir = path.join(root, ".next", "static");
const publicDir = path.join(root, "public");
const distRoot = path.join(root, "dist");
const stageRoot = path.join(distRoot, "nss-site");

if (!existsSync(standalone) || !existsSync(staticDir)) {
  console.error(
    "❌ .next/standalone or .next/static is missing. Run `npm run build` first."
  );
  process.exit(1);
}

console.log("• Cleaning dist/ …");
rmSync(distRoot, { recursive: true, force: true });
mkdirSync(stageRoot, { recursive: true });

console.log("• Copying standalone server …");
cpSync(standalone, stageRoot, { recursive: true });

console.log("• Copying .next/static …");
mkdirSync(path.join(stageRoot, ".next"), { recursive: true });
cpSync(staticDir, path.join(stageRoot, ".next", "static"), { recursive: true });

console.log("• Copying public/ …");
cpSync(publicDir, path.join(stageRoot, "public"), { recursive: true });

console.log("• Seeding data/ …");
mkdirSync(path.join(stageRoot, "data"), { recursive: true });
const dataDir = path.join(root, "data");
if (existsSync(dataDir)) {
  cpSync(dataDir, path.join(stageRoot, "data"), { recursive: true });
}
const sqliteFile = path.join(stageRoot, "data", "nss.sqlite");
if (!existsSync(sqliteFile)) {
  console.log("• No data/nss.sqlite yet — server will create it on first volunteer signup.");
}

const templates = path.join(root, "scripts", "deploy-templates");
for (const [src, dest] of [
  ["start.sh", "start.sh"],
  ["ecosystem.config.js", "ecosystem.config.js"],
  ["HOSTINGER-NODE.txt", "HOSTINGER-NODE.txt"],
]) {
  cpSync(path.join(templates, src), path.join(stageRoot, dest));
}
try {
  execSync(`chmod +x "${path.join(stageRoot, "start.sh")}"`);
} catch {
  /* best-effort */
}

if (process.platform === "darwin") {
  console.warn(
    "\n⚠️  Packaged on macOS: better-sqlite3 may crash on Linux Hostinger."
  );
  console.warn("   Build on the server or use Docker (see HOSTINGER-NODE.txt).\n");
}

console.log("• Creating dist/nss-site.tar.gz …");
execSync(`tar -czf "${path.join(distRoot, "nss-site.tar.gz")}" -C "${distRoot}" nss-site`, {
  stdio: "inherit",
});

console.log("• Creating dist/nss-site.zip …");
execSync(`cd "${distRoot}" && zip -qr "nss-site.zip" "nss-site"`, {
  stdio: "inherit",
  shell: "/bin/bash",
});

console.log("\n✅ Done. Requires Node.js on the server (not static HTML only).");
execSync(`ls -lh "${distRoot}"`, { stdio: "inherit" });
