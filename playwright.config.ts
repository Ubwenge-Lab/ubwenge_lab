import { defineConfig } from '@playwright/test';
// Tests run against a built preview: npm run build && npm run preview -- --port 4321
export default defineConfig({
  testDir: 'tests',
  timeout: 90_000,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: process.env.SITE_TEST_URL ?? 'http://127.0.0.1:4321', headless: true },
});
