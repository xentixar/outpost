import { RELEASES_API, type GhRelease } from "./releases";

/**
 * Releases at build time, so pages work before (or without) JavaScript.
 * The pages fetch again in the browser to pick up newer releases.
 */
export const releases: GhRelease[] = await load();

async function load(): Promise<GhRelease[]> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const res = await fetch(`${RELEASES_API}?per_page=20`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    return (await res.json()) as GhRelease[];
  } catch (err) {
    console.warn("Building without release data:", err);
    return [];
  }
}
