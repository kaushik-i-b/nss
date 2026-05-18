#!/usr/bin/env node
import { existsSync, renameSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const apiDir = path.join(root, "src", "app", "api");
const stashDir = path.join(root, ".api-routes-stash");

const mode = process.argv[2];
if (mode === "stash") {
  if (existsSync(apiDir)) {
    rmSync(stashDir, { recursive: true, force: true });
    renameSync(apiDir, stashDir);
    console.log("• Stashed src/app/api for static export");
  }
} else if (mode === "restore") {
  if (existsSync(stashDir)) {
    if (existsSync(apiDir)) rmSync(apiDir, { recursive: true, force: true });
    renameSync(stashDir, apiDir);
    console.log("• Restored src/app/api");
  }
} else {
  console.error("Usage: stash-api-routes.mjs stash|restore");
  process.exit(1);
}
