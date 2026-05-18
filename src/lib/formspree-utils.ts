/** Production Formspree form — volunteer signups */
export const DEFAULT_FORMSPREE_URL = "https://formspree.io/f/xykvzgoe";

const SCRIPT_ID = "nss-formspree-config";

/**
 * Formspree form action URLs: https://formspree.io/f/{id}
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

function parseFormspreeFromJsonText(text: string): string {
  const cleaned = text.replace(/^\uFEFF/, "").trim();
  if (!cleaned) return "";
  try {
    const data = JSON.parse(cleaned) as { formspreeUrl?: unknown };
    const url =
      typeof data.formspreeUrl === "string"
        ? normalizeFormspreeUrl(data.formspreeUrl)
        : "";
    return isValidFormspreeActionUrl(url) ? url : "";
  } catch {
    return "";
  }
}

/** Read URL baked into static HTML (layout script tag). */
export function readFormspreeFromDocument(): string {
  if (typeof document === "undefined") return "";
  const el = document.getElementById(SCRIPT_ID);
  if (!el?.textContent) return "";
  return parseFormspreeFromJsonText(el.textContent);
}

/** Fetch /volunteer-form.json (and optional cache-bust). */
export async function fetchFormspreeFromConfig(): Promise<string> {
  try {
    const response = await fetch(`/volunteer-form.json?_=${Date.now()}`, {
      cache: "no-store",
    });
    if (!response.ok) return "";
    return parseFormspreeFromJsonText(await response.text());
  } catch {
    return "";
  }
}

/** Best available Formspree URL (never empty if DEFAULT is set). */
export async function resolveFormspreeActionUrl(
  buildTimeUrl?: string
): Promise<string> {
  const fromDom = readFormspreeFromDocument();
  if (fromDom) return fromDom;

  const fromFetch = await fetchFormspreeFromConfig();
  if (fromFetch) return fromFetch;

  const fromBuild = buildTimeUrl ? normalizeFormspreeUrl(buildTimeUrl) : "";
  if (fromBuild && isValidFormspreeActionUrl(fromBuild)) return fromBuild;

  return DEFAULT_FORMSPREE_URL;
}
