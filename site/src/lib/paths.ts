const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Address of a page or public file, given as `/download/`, under the site's base path. */
export function url(path: string): string {
  return `${base}${path}`;
}
