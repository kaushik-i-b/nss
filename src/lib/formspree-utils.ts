/**
 * Formspree form action URLs: https://formspree.io/f/{id}
 * Optional ?query or #hash are allowed (we validate the /f/{id} segment).
 */
export function isValidFormspreeActionUrl(url: string): boolean {
  const u = url.trim();
  if (!u.startsWith("https://formspree.io/f/")) return false;
  const afterPrefix = u.slice("https://formspree.io/f/".length);
  const id = afterPrefix.split(/[?#]/)[0] ?? "";
  return /^[a-zA-Z0-9_-]+$/.test(id);
}

export function normalizeFormspreeUrl(url: string): string {
  return url.trim();
}
