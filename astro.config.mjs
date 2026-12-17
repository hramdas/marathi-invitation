import { defineConfig } from "astro/config";
import react from "@astrojs/react";
export default defineConfig({
  site: new URL(process.env.SITE_URL || "https://marathit.in/invitation/")
    .origin,
  base: process.env.BASE_PATH || "/",
  trailingSlash: "always",
  output: "static",
  integrations: [react()],
  vite: { build: { assetsInlineLimit: 1000 } },
  devToolbar: { enabled: false },
});
