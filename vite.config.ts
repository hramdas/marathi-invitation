import { defineConfig } from "vite";
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  server: { allowedHosts: true },
  build: { assetsInlineLimit: 1000 },
});
