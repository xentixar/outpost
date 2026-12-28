/** Public releases-only repo - binaries live here; app source stays private. */
export const RELEASES_REPO = "xentixar/outpost-releases";
export const RELEASES_API = `https://api.github.com/repos/${RELEASES_REPO}/releases`;
export const RELEASES_LATEST_API = `${RELEASES_API}/latest`;
export const RELEASES_PAGE = `https://github.com/${RELEASES_REPO}/releases`;

export type PlatformId =
  | "linux-deb"
  | "linux-appimage"
  | "windows-msi"
  | "windows-exe"
  | "macos-arm"
  | "macos-intel";

export type Platform = {
  id: PlatformId;
  label: string;
  os: "linux" | "windows" | "macos";
  arch?: "arm64" | "x64";
  extHint: string;
};

export const PLATFORMS: Platform[] = [
  { id: "linux-deb", label: "Linux (.deb)", os: "linux", extHint: ".deb" },
  {
    id: "linux-appimage",
    label: "Linux (.AppImage)",
    os: "linux",
    extHint: ".AppImage",
  },
  { id: "windows-msi", label: "Windows (.msi)", os: "windows", extHint: ".msi" },
  { id: "windows-exe", label: "Windows (.exe)", os: "windows", extHint: ".exe" },
  {
    id: "macos-arm",
    label: "macOS Apple Silicon",
    os: "macos",
    arch: "arm64",
    extHint: ".dmg",
  },
  {
    id: "macos-intel",
    label: "macOS Intel",
    os: "macos",
    arch: "x64",
    extHint: ".dmg",
  },
];

export type ClassifiedAsset = {
  platformId: PlatformId;
  name: string;
  url: string;
  size: number;
};

/**
 * Map a Tauri / GitHub release asset filename to a download platform card.
 * Patterns cover common Tauri bundle names (Outpost_*.deb, *-aarch64.dmg, etc.).
 */
export function classifyAsset(filename: string): PlatformId | null {
  const name = filename.toLowerCase();

  if (name.endsWith(".deb")) return "linux-deb";
  if (name.endsWith(".appimage")) return "linux-appimage";
  if (name.endsWith(".msi")) return "windows-msi";
  // setup / nsis installers; skip plain unsigned helper binaries if ambiguous
  if (name.endsWith(".exe") && !name.includes("uninstall")) return "windows-exe";

  // .app.tar.gz is a Tauri auto-updater artifact, not a user installer; ignore it
  // so the macOS cards serve the .dmg.
  if (name.endsWith(".dmg")) {
    if (
      name.includes("aarch64") ||
      name.includes("arm64") ||
      name.includes("apple-silicon") ||
      name.includes("silicon")
    ) {
      return "macos-arm";
    }
    if (
      name.includes("x86_64") ||
      name.includes("x64") ||
      name.includes("intel") ||
      name.includes("amd64")
    ) {
      return "macos-intel";
    }
    // universal / unmarked dmg → prefer Apple Silicon card (most common today)
    return "macos-arm";
  }

  return null;
}

export function detectOs(): "linux" | "windows" | "macos" | "unknown" {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent.toLowerCase();
  const platform = (navigator.platform || "").toLowerCase();
  if (platform.includes("mac") || ua.includes("mac")) return "macos";
  if (platform.includes("win") || ua.includes("win")) return "windows";
  if (platform.includes("linux") || ua.includes("linux")) return "linux";
  return "unknown";
}

export type GhAsset = {
  name: string;
  browser_download_url: string;
  size: number;
};

export type GhRelease = {
  tag_name: string;
  name: string | null;
  body: string | null;
  published_at: string | null;
  html_url: string;
  assets: GhAsset[];
};

export function classifyReleaseAssets(assets: GhAsset[]): ClassifiedAsset[] {
  const out: ClassifiedAsset[] = [];
  for (const asset of assets) {
    const platformId = classifyAsset(asset.name);
    if (!platformId) continue;
    // first match wins per platform
    if (out.some((a) => a.platformId === platformId)) continue;
    out.push({
      platformId,
      name: asset.name,
      url: asset.browser_download_url,
      size: asset.size,
    });
  }
  return out;
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(iso: string | null): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

/** Tiny markdown → HTML for release notes (headings, lists, code, links, paragraphs). */
export function renderReleaseMarkdown(md: string): string {
  const escape = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const inline = (s: string) =>
    escape(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(
        /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
        '<a href="$2" rel="noopener noreferrer" target="_blank">$1</a>',
      );

  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      html.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      html.push("</ol>");
      inOl = false;
    }
  };

  for (const line of lines) {
    if (/^###\s+/.test(line)) {
      closeLists();
      html.push(`<h3>${inline(line.replace(/^###\s+/, ""))}</h3>`);
      continue;
    }
    if (/^##\s+/.test(line)) {
      closeLists();
      html.push(`<h2>${inline(line.replace(/^##\s+/, ""))}</h2>`);
      continue;
    }
    if (/^#\s+/.test(line)) {
      closeLists();
      html.push(`<h2>${inline(line.replace(/^#\s+/, ""))}</h2>`);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      if (!inUl) {
        closeLists();
        html.push("<ul>");
        inUl = true;
      }
      html.push(`<li>${inline(line.replace(/^[-*]\s+/, ""))}</li>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      if (!inOl) {
        closeLists();
        html.push("<ol>");
        inOl = true;
      }
      html.push(`<li>${inline(line.replace(/^\d+\.\s+/, ""))}</li>`);
      continue;
    }
    if (line.trim() === "") {
      closeLists();
      continue;
    }
    closeLists();
    html.push(`<p>${inline(line)}</p>`);
  }
  closeLists();
  return html.join("\n");
}
