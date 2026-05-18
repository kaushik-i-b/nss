/**
 * Site-wide configuration.
 *
 * Volunteer stats are served by Next.js API routes (`/api/stats`, `/api/volunteers`).
 * Deploy with `output: "standalone"` and run `node server.js` (see npm run package).
 */

import { DEFAULT_FORMSPREE_URL } from "@/lib/formspree-utils";

export const FORMSPREE_ENDPOINT = DEFAULT_FORMSPREE_URL;
