import { test, expect, type Page } from '@playwright/test'

/**
 * The authenticated platform, driven in a real browser.
 *
 * Needs a throwaway QA account with a populated institution:
 *   QA_EMAIL=... QA_PASSWORD=... BASE_URL=https://aynplatform.app \
 *     npx playwright test e2e/platform.spec.ts
 * Without those two variables the whole file skips, so CI stays green.
 */

const EMAIL = process.env.QA_EMAIL
const PASSWORD = process.env.QA_PASSWORD

const ROUTES: Array<[string, RegExp]> = [
  ['/platform/dashboard', /لوحة|Dashboard/i],
  ['/platform/standards', /المعايير|Standards/i],
  ['/platform/action-center', /مركز الإجراءات|Action Center/i],
  ['/platform/evidence', /الأدلة|Evidence/i],
  ['/platform/gap-analysis', /تحليل الفجوات|Gap/i],
  ['/platform/analytics', /التحليلات|Analytics/i],
  ['/platform/settings', /الإعدادات|Settings/i],
]

async function signIn(page: Page) {
  await page.goto('/login')
  await page.locator('input[type="email"], input[name="email"]').first().fill(EMAIL!)
  await page.locator('input[type="password"]').first().fill(PASSWORD!)
  await page.locator('button[type="submit"]').first().click()
  await page.waitForURL(/\/platform|\/onboarding/, { timeout: 45_000 })
}

test.describe('platform interaction states', () => {
  test.skip(!EMAIL || !PASSWORD, 'needs QA_EMAIL and QA_PASSWORD')

  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('ayn-ui-language', 'ar')
    })
    await signIn(page)
  })

  for (const [route, heading] of ROUTES) {
    test(`${route} answers hover, focus and keeps its layout`, async ({ page }) => {
      await page.goto(route)
      await expect(page.getByRole('heading').first()).toBeVisible()
      await expect(page.locator('body')).toContainText(heading)

      // No sideways scroll at 390.
      await page.setViewportSize({ width: 390, height: 844 })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect(overflow, `${route} scrolls sideways at 390`).toBeLessThanOrEqual(2)

      // The first real button on the screen reacts to the pointer.
      const button = page.locator('main button:not([disabled])').first()
      if (await button.count()) {
        const read = () =>
          button.evaluate((el) => {
            const style = getComputedStyle(el)
            return `${style.backgroundColor}|${style.boxShadow}|${style.transform}`
          })
        const rest = await read()
        await button.hover()
        await page.waitForTimeout(400)
        expect(await read(), `${route}: the first button does not change on hover`).not.toBe(rest)
      }

      // Keyboard focus is visible somewhere on the screen.
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')
      const focusedOutline = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null
        if (!el) return 'none'
        const style = getComputedStyle(el)
        return `${style.outlineWidth}|${style.boxShadow}`
      })
      expect(focusedOutline, `${route}: focus is invisible`).not.toBe('0px|none')
    })
  }

  test('dark mode keeps the same interaction language', async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('theme', 'dark')
    })
    await page.goto('/platform/dashboard')
    const dark = await page.evaluate(() => document.documentElement.classList.contains('dark'))
    expect(dark, 'dark mode did not apply').toBe(true)

    const button = page.locator('main button:not([disabled])').first()
    if (await button.count()) {
      const rest = await button.evaluate((el) => getComputedStyle(el).boxShadow)
      await button.hover()
      await page.waitForTimeout(400)
      const hovered = await button.evaluate((el) => getComputedStyle(el).boxShadow)
      expect(hovered, 'no hover elevation in dark mode').not.toBe(rest)
    }
  })
})
