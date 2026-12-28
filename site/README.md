# Outpost website

The site at [xentixar.github.io/outpost](https://xentixar.github.io/outpost/), built with Astro and Tailwind. Pushing a change in this folder to `main` deploys it to GitHub Pages.

```bash
npm install
npm run dev      # http://localhost:4321/outpost/
npm test
npm run build    # output in dist
```

- The site is served under `/outpost/`, so write internal links with `url("/page/")` from `src/lib/paths.ts`. In Markdown docs, use relative links.
- The download and changelog pages read this repo's releases through the GitHub API, so a new release shows up without redeploying. To change the changelog, edit the release notes.
- The app screenshots in `public/` come in light and dark pairs and use made-up data. The main README uses them too.
