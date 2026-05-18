#!/usr/bin/env node
import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const stash = path.join(root, "scripts", "stash-api-routes.mjs");

try {
  execSync(`node "${stash}" stash`, { cwd: root, stdio: "inherit" });
  execSync("node scripts/sync-public-stats.mjs", { cwd: root, stdio: "inherit" });
  execSync("NSS_STATIC_EXPORT=1 next build", {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, NSS_STATIC_EXPORT: "1" },
  });
} finally {
  execSync(`node "${stash}" restore`, { cwd: root, stdio: "inherit" });
}
