/**
 * Global setup: warm up the dev server before any tests run.
 * Next.js lazily compiles pages; hitting them once avoids cold-start timeouts.
 */
import { chromium } from '@playwright/test'

export default async function globalSetup() {
  const browser = await chromium.launch()
  const page = await browser.newPage()

  // Warm up the main pages so they are compiled before tests start
  const baseURL = process.env.BASE_URL || 'http://localhost:3000'
  const pages = ['/', '/login', '/platform/horus-ai']

  for (const path of pages) {
    try {
      await page.goto(`${baseURL}${path}`, {
        waitUntil: 'domcontentloaded',
        timeout: 60_000,
      })
    } catch {
      // Ignore errors during warmup — server may redirect or need auth
    }
  }

  // With QA credentials, sign in once here and save the session for the
  // authenticated spec. The login endpoint sets a session cookie, so the
  // browser context - not localStorage - is what has to be carried over.
  const email = process.env.QA_EMAIL
  const password = process.env.QA_PASSWORD
  if (email && password) {
    const context = await browser.newContext({ baseURL })
    const page = await context.newPage()
    await page.goto(`${baseURL}/login`, { waitUntil: 'domcontentloaded' })
    await page.locator('input[type="email"], input[name="email"]').first().fill(email)
    await page.locator('input[type="password"]').first().fill(password)
    await page.locator('button[type="submit"]').first().click()
    await page.waitForURL((url) => /^\/(platform|onboarding)/.test(url.pathname), { timeout: 45_000 })
    await page.waitForTimeout(1_500)
    await context.storageState({ path: 'e2e/.auth/qa.json' })
    await context.close()
  }

  await browser.close()
}
