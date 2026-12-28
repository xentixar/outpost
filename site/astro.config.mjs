// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://xentixar.github.io",
  // GitHub Pages serves a project repo under its name.
  base: "/outpost-releases",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
});
