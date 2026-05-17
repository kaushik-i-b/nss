#!/usr/bin/env node
// Package the static export (`out/`) for upload into a Hostinger
// `public_html` folder. Produces:
//   dist/nss-site-static.zip
//   dist/nss-site-static.tar.gz
//
// Pre-req: `npm run build` (with `output: "export"` in next.config.ts).

import { execSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, cpSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "out");
const distRoot = path.join(root, "dist");
const stageRoot = path.join(distRoot, "nss-site-static");

if (!existsSync(outDir)) {
  console.error(
    "❌ out/ is missing. Run `npm run build` first (output: \"export\" must be set in next.config.ts)."
  );
  process.exit(1);
}

console.log("• Cleaning dist/ …");
rmSync(distRoot, { recursive: true, force: true });
mkdirSync(stageRoot, { recursive: true });

console.log("• Copying static export …");
cpSync(outDir, stageRoot, { recursive: true });

console.log("• Writing .htaccess for clean URLs + asset caching …");
const htaccess = `# National Secular Sangh — static export\nOptions -MultiViews\nRewriteEngine On\n\n# Serve pretty URLs (Next.js export uses trailingSlash, this maps /about -> /about/index.html)\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule ^([^/]+)/?$ $1/index.html [L]\n\n# Long cache for hashed Next.js assets\n<IfModule mod_headers.c>\n  <FilesMatch \"\\.(?:js|css|woff2?|svg|png|jpg|jpeg|gif|webp|ico)$\">\n    Header set Cache-Control \"public, max-age=31536000, immutable\"\n  </FilesMatch>\n  <FilesMatch \"\\.html$\">\n    Header set Cache-Control \"no-cache\"\n  </FilesMatch>\n</IfModule>\n\nErrorDocument 404 /404.html\n`;
writeFileSync(path.join(stageRoot, ".htaccess"), htaccess);

console.log("• Writing UPLOAD_INSTRUCTIONS.txt …");
const readme = `National Secular Sangh — static site bundle\n===========================================\n\nWhat you're holding:\n  Everything in this folder is the complete website as static files.\n  Upload the CONTENTS of this folder (not the folder itself) into your\n  Hostinger 'public_html' directory.\n\nHostinger upload steps (no SSH required):\n  1. Log in to Hostinger hPanel.\n  2. Open: Hosting -> Manage -> File Manager.\n  3. Open the 'public_html' folder.\n  4. Delete anything already inside it (the default 'default.php' etc.).\n  5. Click 'Upload Files' and select 'nss-site-static.zip'.\n  6. Right-click the uploaded zip in File Manager -> Extract -> extract into public_html.\n  7. You should now see index.html, _next/, branding/, etc. directly inside public_html.\n  8. Delete the leftover zip file.\n  9. Visit your domain. The site should be live.\n\nForm submissions:\n  The Volunteer form posts to Formspree. Make sure FORMSPREE_ENDPOINT\n  in src/lib/site-config.ts contains your real Formspree URL before\n  building. Submissions arrive in your Formspree dashboard and the\n  configured email inbox.\n\nUpdating the site later:\n  npm run build && npm run package    # on your laptop\n  Re-upload the new nss-site-static.zip and re-extract.\n`;
writeFileSync(path.join(stageRoot, "UPLOAD_INSTRUCTIONS.txt"), readme);

console.log("• Creating dist/nss-site-static.tar.gz …");
execSync(
  `tar -czf "${path.join(distRoot, "nss-site-static.tar.gz")}" -C "${distRoot}" nss-site-static`,
  { stdio: "inherit" }
);

console.log("• Creating dist/nss-site-static.zip …");
execSync(`cd "${distRoot}" && zip -qr "nss-site-static.zip" "nss-site-static"`, {
  stdio: "inherit",
  shell: "/bin/bash",
});

console.log("\n✅ Done. Archives are in dist/:");
execSync(`ls -lh "${distRoot}"`, { stdio: "inherit" });
console.log(
  "\nNext step: upload dist/nss-site-static.zip via Hostinger File Manager into public_html and extract."
);
