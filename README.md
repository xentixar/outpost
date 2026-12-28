# Outpost releases

Public installers and website for [Outpost](https://xentixar.github.io/outpost-releases/), the offline-first API client for humans and AI agents.

The app source is private. This repo holds the release files and the website.

## Download

Use the [download page](https://xentixar.github.io/outpost-releases/download/) or go to the [latest release](https://github.com/xentixar/outpost-releases/releases/latest).

| OS | Files |
|---|---|
| Linux | `.deb`, `.AppImage`, `.rpm` |
| Windows | `.msi`, `-setup.exe` |
| macOS Apple Silicon | `_aarch64.dmg` |
| macOS Intel | `_x64.dmg` |

## Releases

Pushing a `v*` tag in the private app repo builds the installers and publishes them here. The website's download and changelog pages read this repo's releases through the GitHub API, so a new release shows up without redeploying the site. To change the changelog, edit the release notes.

## Website

The site is in [`site/`](site), built with Astro and Tailwind. Pushing a change there to `main` deploys it to GitHub Pages.

```bash
cd site
npm install
npm run dev      # http://localhost:4321/outpost-releases/
npm test
npm run build    # output in site/dist
```

The site is served under `/outpost-releases/`, so write internal links with `url("/page/")` from `src/lib/paths.ts`. In Markdown docs, use relative links.

The app screenshots in `site/public/` come in light and dark pairs and use made-up data.
