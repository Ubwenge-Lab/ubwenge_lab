import { defineConfig } from '@playwright/test';
// Tests run against a built preview: SITE_URL=http://localhost:4321 SITE_BASE=/ npm run build && npm run preview -- --port 4321
export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: process.env.V3_URL ?? 'http://127.0.0.1:4321', headless: true },
});
