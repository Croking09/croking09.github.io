// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "astro-sitemap";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://croking09.github.io",
  integrations: [sitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
