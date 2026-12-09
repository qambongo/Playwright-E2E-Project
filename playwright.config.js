// @ts-check
const { defineConfig, devices } = require('@playwright/test');
// Default timeout for expect() assertions: 50 seconds (10 * 5000 ms).
export default defineConfig({
  expect: {
    timeout: 10 * 5000,
  },
});


module.exports = defineConfig({
  testDir: './tests',

  fullyParallel: true,
  // Fail the CI run if a test.only() was committed by mistake.
  forbidOnly: !!process.env.CI,
  // retries: 1,
  // Run one test at a time. All specs log in as the same user and place
  // orders, so running them in parallel could make them interfere.
  workers:1,
  // Writes an HTML report to playwright-report/. Open it with `npx playwright show-report`.
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    // Keep a trace, screenshot and video only when a test fails, for debugging.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video:'retain-on-failure',
    permissions: ['geolocation'],
    ignoreHTTPSErrors: true
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
      ...devices['Desktop Chrome'], 
      headless: true
      },
    }

    

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'],
    //   headless: false 
    // },
    // }

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

