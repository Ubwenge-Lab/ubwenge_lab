import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:4331', screenshot: 'only-on-failure', trace: 'off' },
  webServer: { command: 'npm run serve', url: 'http://127.0.0.1:4331/', reuseExistingServer: true, timeout: 120000 },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
