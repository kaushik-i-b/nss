/**
 * Site-wide configuration for the STATIC build of the website.
 *
 * Edit the values below whenever you need to change them, then run:
 *   npm run build
 *   npm run package
 *
 * Re-upload the new dist/nss-site-static.zip contents into public_html.
 */

/**
 * Formspree endpoint that receives Volunteer Signup submissions.
 *
 * 1. Create a free account at https://formspree.io with your email.
 * 2. Create a new form named "NSS Volunteer Signups".
 * 3. Copy the form's POST URL (looks like https://formspree.io/f/xyzabcde).
 * 4. Paste it here, save the file, rebuild and redeploy.
 */
import { DEFAULT_FORMSPREE_URL } from "@/lib/formspree-utils";

export const FORMSPREE_ENDPOINT = DEFAULT_FORMSPREE_URL;

/**
 * Static counters shown on the homepage. Update these manually as the
 * movement grows. Real-time counters require the dynamic (VPS) version
 * of the site.
 */
export const SITE_STATS = {
  volunteers: 0,
  districts: 0,
  youthLeaders: 0,
  programmes: 0,
};
