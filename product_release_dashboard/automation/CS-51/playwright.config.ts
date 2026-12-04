import { defineConfig, devices } from '@playwright/test';

// NOTE: This dashboard is served via file:// protocol.
// If script.js ever uses fetch/XHR against external URLs, those calls may hit
// CORS restrictions under file:// (browsers block cross-origin requests from
// file:// origins). The dashboard currently uses only LocalStorage — no network
// calls — so file:// is safe for this test suite.

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // file:// + LocalStorage — run serially to avoid cross-test contamination
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list']
  ],
  use: {
    // Absolute file:// URL — no http-server required
    baseURL: 'file:///C:/Users/DipakMandlik/Desktop/AgenticAI/Final_implementation/AgenticAI/product_release_dashboard/index.html',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    // Chromium only as confirmed in framework selection
    browserName: 'chromium',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // No webServer block — file:// protocol requires no server
});
