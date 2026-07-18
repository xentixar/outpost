# Outpost releases

Public installers for [Outpost](https://outpost-api-client.vercel.app), the offline-first API client for humans and AI agents.

The app source is private. This repo only hosts release binaries so the marketing site can link downloads without exposing the codebase.

## Download

Go to the [latest release](https://github.com/xentixar/outpost-releases/releases/latest).

| OS | Assets |
|---|---|
| Linux | `.deb`, `.AppImage`, `.rpm` |
| Windows | `.msi`, `-setup.exe` |
| macOS Apple Silicon | `_aarch64.dmg` |
| macOS Intel | `_x64.dmg` |

## Publishing a new release

Mirror a private build into this public repo. From a machine with `gh` authenticated:

```bash
# Copy an existing release from the private app repo:
VERSION=v1.2.0
gh release download "$VERSION" --repo xentixar/outpost --dir ./assets
gh release create "$VERSION" --repo xentixar/outpost-releases \
  --title "Outpost $VERSION" \
  --notes-file <(gh release view "$VERSION" --repo xentixar/outpost --json body -q .body) \
  ./assets/*
```

Or upload freshly built installers directly:

```bash
gh release create v1.2.0 --repo xentixar/outpost-releases \
  --title "Outpost v1.2.0" \
  --notes "What's new in this release." \
  ./Outpost_1.2.0_amd64.deb \
  ./Outpost_1.2.0_amd64.AppImage \
  ./Outpost_1.2.0_x64_en-US.msi \
  ./Outpost_1.2.0_x64-setup.exe \
  ./Outpost_1.2.0_aarch64.dmg \
  ./Outpost_1.2.0_x64.dmg
```

The website `/download` and `/changelog` pages read this repo via the GitHub API, so publishing a release updates them with no redeploy.
