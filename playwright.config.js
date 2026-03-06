import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration.
 *
 * E2E tests run against the Vite dev server (started automatically).
 * In CI, set the PLAYWRIGHT_BASE_URL env var to point at a preview build
 * if you prefer to test against a production build.
 *
 * Run all E2E tests:   npm run test:e2e
 * Interactive UI mode: npm run test:e2e:ui
 */
export default defineConfig({
  testDir: './tests',

  // Fail fast in CI; retry flakes locally.
  retries: process.env.CI ? 2 : 0,

  // Parallelise across workers in CI.
  workers: process.env.CI ? 4 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],

  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173',

    // Disable CSS animations so tests never race against opacity/transform transitions.
    reducedMotion: 'reduce',

    // Capture traces on first retry so failures are easy to diagnose.
    trace: 'on-first-retry',

    // Screenshots on failure.
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 14'] },
    },
  ],

  // Start the Vite dev server before running tests; reuse if already running.
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
