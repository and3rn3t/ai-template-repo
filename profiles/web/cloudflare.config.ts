import { defineConfig } from 'cf/config';

// Cloudflare Workers + static assets (SPA), deployed with `cf`. Docs:
// https://developers.cloudflare.com/cf/projects/cloudflare-config/
export default defineConfig({
  worker: {
    name: 'replace-project-name',
    compatibilityDate: '2026-10-01',
    assets: { notFoundHandling: 'single-page-application' },
    observability: { enabled: true },
    // Add an API: set entrypoint: 'worker/index.ts' and assets.runWorkerFirst: ['/api/*'], import
    // `bindings` from 'cf/config' too, and name what the API uses. A secret is named here, never
    // valued: a deploy stops while a named one is not set on the Worker (see .dev.vars.example).
    //   env: { ASSETS: bindings.assets(), MY_KV: bindings.kv({ id: '...' }), API_KEY: bindings.secret() },
  },
});
