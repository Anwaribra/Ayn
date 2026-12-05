import { defineConfig, devices } from '@playwright/test';

// Point the suite at a running deployment with BASE_URL, or let it start the
// dev server itself. Same tests either way, so a live smoke run is one env var.
const baseURL = process.env.BASE_URL || 'http://localhost:3000'

export default defineConfig({
    testDir: './e2e',
    globalSetup: './e2e/global-setup.ts',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 1,
    workers: process.env.CI ? 1 : 2,
    reporter: [['html', { open: 'never' }], ['list']],
    timeout: 60_000,
    use: {
        baseURL,
        // When a QA account is supplied, sign in once in global setup and
        // reuse that saved session (the app authenticates with a cookie, so
        // the pages need the cookie, not just localStorage).
        ...(process.env.QA_EMAIL && process.env.QA_PASSWORD
            ? { storageState: 'e2e/.auth/qa.json' }
            : {}),
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        actionTimeout: 20_000,
        navigationTimeout: 45_000,
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'mobile-chrome',
            use: { ...devices['Pixel 5'] },
            testMatch: ['**/horus.spec.ts', '**/landing.spec.ts'],
        },
    ],
    webServer: process.env.BASE_URL
        ? undefined
        : {
              command: 'pnpm dev',
              url: 'http://localhost:3000',
              reuseExistingServer: !process.env.CI,
              timeout: 120_000,
          },
});
