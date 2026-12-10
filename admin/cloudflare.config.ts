import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "art-media-admin",
    compatibilityDate: "2026-12-10",
    assets: { notFoundHandling: "single-page-application" },
  },
});
