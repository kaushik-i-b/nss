#!/usr/bin/env node
// Static HTML export for Hostinger public_html (no Node.js required).
// Produces: dist/nss-site-static.zip

import { execSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, cpSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "out");
const distRoot = path.join(root, "dist");
const stageRoot = path.join(distRoot, "nss-site-static");

console.log("• Building static export …");
execSync("node scripts/build-static.mjs", { cwd: root, stdio: "inherit" });

if (!existsSync(outDir)) {
  console.error("❌ out/ is missing after build.");
  process.exit(1);
}

console.log("• Packaging dist/nss-site-static.zip …");
rmSync(distRoot, { recursive: true, force: true });
mkdirSync(stageRoot, { recursive: true });
cpSync(outDir, stageRoot, { recursive: true });

const templates = path.join(root, "scripts", "deploy-templates");
cpSync(
  path.join(templates, "HOSTINGER-STATIC.txt"),
  path.join(stageRoot, "HOSTINGER-STATIC.txt")
);

execSync(`cd "${distRoot}" && zip -qr "nss-site-static.zip" "nss-site-static"`, {
  stdio: "inherit",
  shell: "/bin/bash",
});

console.log("\n✅ FIX 503: hPanel → disable Node.js for nssind.org");
console.log("   Upload dist/nss-site-static/* → public_html");
console.log("   Read HOSTINGER-STATIC.txt inside the zip.");
execSync(`ls -lh "${path.join(distRoot, "nss-site-static.zip")}"`, { stdio: "inherit" });
