import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 100000,
  expect: {
    timeout: 20000,
  },
  retries: 1,
  workers: 1,
  use: {
    headless: false,
    baseURL: 'https://webcatalog.io/en',
    viewport: { width: 800, height: 600 },
    ignoreHTTPSErrors: true,
    screenshot: 'off',
    video: 'off',
    trace: 'retain-on-failure',
    actionTimeout: 20000,
    navigationTimeout: 40000,
  },
  reporter: [
    ['line'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  projects: [
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  
globalTeardown: './src/utils/global-teardown.ts',

});