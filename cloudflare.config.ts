import { existsSync } from "node:fs";
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "@astrojs/cloudflare/entrypoints/server" with { type: "cf-worker" };

// Values in .env (copied from .env.example) are for this computer only.
if (existsSync(".env")) process.loadEnvFile(".env");

// The Worker: its name, settings and bindings (variables, D1, KV, R2…).
// https://developers.cloudflare.com/cf/projects/cloudflare-config/
export default defineConfig({
  worker: {
    // The deploy workflow sets WORKER_NAME to the repository's name, so every copy of this
    // starter deploys as its own Worker. Write a fixed name here to choose your own.
    name: process.env.WORKER_NAME || "starter-cloudflare-astro",
    compatibilityDate: "2026-12-16",
    compatibilityFlags: ["global_fetch_strictly_public"],
    entrypoint,
    env: {
      ASSETS: bindings.assets(),
      // A plain variable, read in code as `env.APP_NAME` (import { env } from "cloudflare:workers").
      APP_NAME: bindings.text(process.env.APP_NAME || "Astro on Cloudflare"),
    },
    observability: {
      enabled: true,
    },
  },
});
