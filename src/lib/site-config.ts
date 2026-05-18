/**
 * Site-wide configuration.
 *
 * Volunteers and stats are stored in SQLite (`data/nss.sqlite`).
 * Run with Node (`npm run dev` or `npm run package:node`) so `/api/*` routes work.
 *
 * Static-only Hostinger deploy: `npm run package` (stats baked into stats.json).
 */

import { DEFAULT_FORMSPREE_URL } from "@/lib/formspree-utils";

export const FORMSPREE_ENDPOINT = DEFAULT_FORMSPREE_URL;
