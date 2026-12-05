/**
 * Global setup: warm up the dev server before any tests run.
 * Next.js lazily compiles pages; hitting them once avoids cold-start timeouts.
 */
import { chromium, request } from '@playwright/test'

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

  // With QA credentials, sign in once through the API and save the session.
  // The login endpoint sets the ayn_session cookie, which is what actually
  // authenticates the platform pages; the form is not needed here.
  const email = process.env.QA_EMAIL
  const password = process.env.QA_PASSWORD
  if (email && password) {
    const api = await request.newContext({ baseURL })
    const response = await api.post('/api/auth/login', { data: { email, password } })
    if (!response.ok()) throw new Error(`QA login failed: ${response.status()}`)
    const body = await response.json()
    const state = await api.storageState()
    await api.dispose()

    const fs = await import('node:fs')
    fs.mkdirSync('e2e/.auth', { recursive: true })
    state.origins = [
      {
        origin: baseURL,
        localStorage: [
          { name: 'user', value: JSON.stringify(body.user ?? {}) },
          { name: 'ayn-ui-language', value: 'ar' },
        ],
      },
    ]
    fs.writeFileSync('e2e/.auth/qa.json', JSON.stringify(state, null, 2))
  }

  await browser.close()
}
