/** Public releases-only repo - binaries live here; app source stays private. */
export const RELEASES_REPO = "xentixar/outpost-releases";
export const RELEASES_API = `https://api.github.com/repos/${RELEASES_REPO}/releases`;
export const RELEASES_LATEST_API = `${RELEASES_API}/latest`;
export const RELEASES_PAGE = `https://github.com/${RELEASES_REPO}/releases`;

export type Os = "linux" | "windows" | "macos";

export type PlatformId =
  | "linux-appimage"
  | "linux-deb"
  | "linux-rpm"
  | "windows-exe"
  | "windows-msi"
  | "macos-arm"
  | "macos-intel";

export type Platform = { id: PlatformId; label: string; hint: string };

/** Every download, by system. The first file of each is the usual choice. */
export const SYSTEMS: { os: Os; label: string; files: Platform[] }[] = [
  {
    os: "windows",
    label: "Windows",
    files: [
      { id: "windows-exe", label: "Installer", hint: ".exe" },
      { id: "windows-msi", label: "MSI package", hint: ".msi" },
    ],
  },
  {
    os: "macos",
    label: "macOS",
    files: [
      { id: "macos-arm", label: "Apple silicon", hint: ".dmg, M1 and newer" },
      { id: "macos-intel", label: "Intel", hint: ".dmg" },
    ],
  },
  {
    os: "linux",
    label: "Linux",
    files: [
      { id: "linux-appimage", label: "AppImage", hint: "any distribution" },
      { id: "linux-deb", label: "Debian, Ubuntu", hint: ".deb" },
      { id: "linux-rpm", label: "Fedora, openSUSE", hint: ".rpm" },
    ],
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
  if (name.endsWith(".rpm")) return "linux-rpm";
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

export function detectOs(): Os | "unknown" {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent.toLowerCase();
  // Phones report Linux or Mac, but have no installer.
  if (/android|iphone|ipad/.test(ua)) return "unknown";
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
    return new Date(iso).toLocaleDateString("en", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

function escape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** The changelog list. Used at build time and again when newer data arrives. */
export function renderReleases(releases: GhRelease[]): string {
  return releases
    .map((r) => {
      const notes = r.body?.trim()
        ? renderReleaseMarkdown(r.body)
        : "<p>No notes for this release.</p>";
      return `<article id="${escape(r.tag_name)}" class="grid gap-x-10 gap-y-4 border-t border-line py-10 md:grid-cols-[11rem_1fr]">
        <header class="md:sticky md:top-24 md:self-start">
          <h2 class="text-2xl font-semibold tracking-tight">${escape(r.tag_name.replace(/^v/, ""))}</h2>
          <p class="mt-1 text-sm text-mute">${formatDate(r.published_at)}</p>
          <a class="link mt-3 inline-block text-sm" href="${escape(r.html_url)}">Files on GitHub</a>
        </header>
        <div class="prose notes max-w-2xl">${notes}</div>
      </article>`;
    })
    .join("");
}

/** Tiny markdown → HTML for release notes (headings, lists, code, links, paragraphs). */
export function renderReleaseMarkdown(md: string): string {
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
